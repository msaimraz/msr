import { NextRequest, NextResponse } from "next/server";

const MAX_BODY_BYTES = 16 * 1024; // 16 KB
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const UPSTREAM_TIMEOUT_MS = 15_000;

const MAX_LENGTHS = {
    name: 120,
    email: 254,
    company: 120,
    whatsapp: 60,
    projectType: 80,
    timeline: 80,
    budget: 80,
    message: 5000,
} as const;

const EMAIL_REGEX =
    /^[^\s@<>()[\]\\.,;:\s@"]+(\.[^\s@<>()[\]\\.,;:\s@"]+)*@([^\s@<>()[\]\\.,;:\s@"]+\.)+[^\s@<>()[\]\\.,;:\s@"]{2,}$/;

// Best-effort per-instance sliding-window rate limiter.
const rateLimitStore = new Map<string, number[]>();

function getClientIp(request: NextRequest): string {
    const forwarded = request.headers.get("x-forwarded-for");
    if (forwarded) {
        const first = forwarded.split(",")[0]?.trim();
        if (first) return first;
    }
    return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
    const now = Date.now();
    const cutoff = now - RATE_LIMIT_WINDOW_MS;

    // Prune stale buckets occasionally to prevent unbounded memory growth.
    if (rateLimitStore.size > 1000) {
        for (const [key, timestamps] of rateLimitStore.entries()) {
            const recent = timestamps.filter((t) => t > cutoff);
            if (recent.length === 0) rateLimitStore.delete(key);
            else rateLimitStore.set(key, recent);
        }
    }

    const existing = (rateLimitStore.get(ip) ?? []).filter((t) => t > cutoff);
    if (existing.length >= RATE_LIMIT_MAX_REQUESTS) {
        const oldest = existing[0] ?? now;
        const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
        rateLimitStore.set(ip, existing);
        return { allowed: false, retryAfterSec };
    }

    existing.push(now);
    rateLimitStore.set(ip, existing);
    return { allowed: true, retryAfterSec: 0 };
}

function sanitizeSingleLine(value: unknown, maxLength: number): string {
    if (typeof value !== "string") return "";
    return value
        .replace(/[\r\n\0]+/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, maxLength);
}

function sanitizeMultiLine(value: unknown, maxLength: number): string {
    if (typeof value !== "string") return "";
    return value
        .replace(/\0/g, "")
        .replace(/\r\n?/g, "\n")
        .trim()
        .slice(0, maxLength);
}

export async function POST(request: NextRequest) {
    try {
        // 1. Check declared size before reading body
        const contentLengthHeader = request.headers.get("content-length");
        if (contentLengthHeader) {
            const contentLength = Number(contentLengthHeader);
            if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
                return NextResponse.json(
                    { ok: false, error: "Request payload is too large." },
                    { status: 413 }
                );
            }
        }

        // 2. Require JSON request body
        const contentType = request.headers.get("content-type") ?? "";
        if (!contentType.toLowerCase().includes("application/json")) {
            return NextResponse.json(
                { ok: false, error: "Unsupported content type." },
                { status: 415 }
            );
        }

        // 3. Enforce actual byte size limit
        const rawBody = await request.text();
        if (new TextEncoder().encode(rawBody).length > MAX_BODY_BYTES) {
            return NextResponse.json(
                { ok: false, error: "Request payload is too large." },
                { status: 413 }
            );
        }

        let body: Record<string, unknown>;
        try {
            const parsed: unknown = JSON.parse(rawBody);
            if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
                return NextResponse.json(
                    { ok: false, error: "Invalid request payload." },
                    { status: 400 }
                );
            }
            body = parsed as Record<string, unknown>;
        } catch {
            return NextResponse.json(
                { ok: false, error: "Invalid JSON payload." },
                { status: 400 }
            );
        }

        // 4. Rate limiting
        const clientIp = getClientIp(request);
        const rate = checkRateLimit(clientIp);
        if (!rate.allowed) {
            return NextResponse.json(
                { ok: false, error: "Too many submissions. Please wait a few minutes and try again." },
                {
                    status: 429,
                    headers: { "Retry-After": String(rate.retryAfterSec) },
                }
            );
        }

        // 5. Honeypot check
        if (typeof body.website === "string" && body.website.trim().length > 0) {
            return NextResponse.json(
                { ok: false, error: "Invalid submission." },
                { status: 400 }
            );
        }

        // 6. Sanitize and validate fields
        const name = sanitizeSingleLine(body.name, MAX_LENGTHS.name);
        const email = sanitizeSingleLine(body.email, MAX_LENGTHS.email).toLowerCase();
        const company = sanitizeSingleLine(body.company, MAX_LENGTHS.company);
        const whatsapp = sanitizeSingleLine(body.whatsapp, MAX_LENGTHS.whatsapp);
        const projectType = sanitizeSingleLine(
            body.projectType ?? body.project_type,
            MAX_LENGTHS.projectType
        );
        const timeline = sanitizeSingleLine(body.timeline, MAX_LENGTHS.timeline);
        const budget = sanitizeSingleLine(body.budget, MAX_LENGTHS.budget);
        const message = sanitizeMultiLine(body.message, MAX_LENGTHS.message);

        if (name.length < 2) {
            return NextResponse.json(
                { ok: false, error: "Please enter your name (at least 2 characters)." },
                { status: 400 }
            );
        }

        if (!email || !EMAIL_REGEX.test(email)) {
            return NextResponse.json(
                { ok: false, error: "Please enter a valid email address." },
                { status: 400 }
            );
        }

        if (message.length < 5) {
            return NextResponse.json(
                { ok: false, error: "Please share a few details about your project." },
                { status: 400 }
            );
        }

        // 7. Validate server-side Apps Script configuration
        const scriptUrl = process.env.GOOGLE_SCRIPT_URL?.trim();
        const scriptSecret = process.env.GOOGLE_SCRIPT_SECRET?.trim();

        if (!scriptUrl || !scriptSecret || !scriptUrl.startsWith("https://script.google.com/")) {
            console.error("Contact API misconfiguration: missing or invalid Google Apps Script settings.");
            return NextResponse.json(
                { ok: false, error: "Contact service is currently unavailable. Please email directly." },
                { status: 500 }
            );
        }

        // 8. Forward to Google Apps Script (handles 302 redirect via redirect: "follow")
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

        let gasResponse: Response;
        try {
            gasResponse = await fetch(scriptUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    secret: scriptSecret,
                    name,
                    email,
                    company,
                    whatsapp,
                    projectType,
                    timeline,
                    budget,
                    message,
                    website: "",
                }),
                redirect: "follow",
                cache: "no-store",
                signal: controller.signal,
            });
        } catch (err) {
            const isTimeout = err instanceof Error && err.name === "AbortError";
            console.error("Google Apps Script request error:", isTimeout ? "Request timed out" : "Network error");
            return NextResponse.json(
                { ok: false, error: "Could not reach the mail service. Please try again shortly." },
                { status: isTimeout ? 504 : 502 }
            );
        } finally {
            clearTimeout(timeoutId);
        }

        const gasText = await gasResponse.text();
        let gasData: { ok?: boolean; error?: string } | null = null;
        try {
            gasData = JSON.parse(gasText) as { ok?: boolean; error?: string };
        } catch {
            gasData = null;
        }

        if (!gasResponse.ok || !gasData || gasData.ok !== true) {
            console.error("Google Apps Script rejected or failed:", {
                status: gasResponse.status,
                ok: gasData?.ok ?? false,
            });
            return NextResponse.json(
                { ok: false, error: "Unable to send your message right now. Please try again later." },
                { status: 502 }
            );
        }

        return NextResponse.json({ ok: true, message: "Message sent successfully." }, { status: 200 });
    } catch (err) {
        console.error("Unexpected /api/contact error:", err instanceof Error ? err.message : "Unknown error");
        return NextResponse.json(
            { ok: false, error: "An unexpected error occurred. Please try again." },
            { status: 500 }
        );
    }
}

