/**
 * Google Apps Script Web App handler for Portfolio Contact Form.
 *
 * Setup:
 * 1. Set Script Property `GOOGLE_SCRIPT_SECRET` in Project Settings -> Script Properties.
 * 2. Deploy as Web App (Execute as: Me, Who has access: Anyone).
 * 3. Put the Web App URL and matching secret in `.env.local` and Vercel env vars.
 */

const RECIPIENT_EMAIL = "mrmsaimraza@gmail.com";

const MAX_LENGTHS = {
  name: 120,
  email: 254,
  company: 120,
  whatsapp: 60,
  projectType: 80,
  timeline: 80,
  budget: 80,
  message: 5000,
};

function doPost(e) {
  try {
    const expectedSecret = PropertiesService.getScriptProperties().getProperty("GOOGLE_SCRIPT_SECRET");
    if (!expectedSecret) {
      return jsonResponse({ ok: false, error: "Server secret is not configured." });
    }

    const payload = parsePayload(e);
    if (!payload) {
      return jsonResponse({ ok: false, error: "Invalid request payload." });
    }

    const providedSecret = typeof payload.secret === "string" ? payload.secret : "";
    if (!timingSafeEqual(providedSecret, expectedSecret)) {
      return jsonResponse({ ok: false, error: "Unauthorized request." });
    }

    // Honeypot check (defense in depth)
    if (typeof payload.website === "string" && payload.website.trim().length > 0) {
      return jsonResponse({ ok: false, error: "Invalid submission." });
    }

    const name = sanitizeSingleLine(payload.name, MAX_LENGTHS.name);
    const email = sanitizeSingleLine(payload.email, MAX_LENGTHS.email).toLowerCase();
    const company = sanitizeSingleLine(payload.company, MAX_LENGTHS.company);
    const whatsapp = sanitizeSingleLine(payload.whatsapp, MAX_LENGTHS.whatsapp);
    const projectType = sanitizeSingleLine(payload.projectType || payload.project_type, MAX_LENGTHS.projectType);
    const timeline = sanitizeSingleLine(payload.timeline, MAX_LENGTHS.timeline);
    const budget = sanitizeSingleLine(payload.budget, MAX_LENGTHS.budget);
    const message = sanitizeMultiLine(payload.message, MAX_LENGTHS.message);

    if (!name || name.length < 2) {
      return jsonResponse({ ok: false, error: "Name is required." });
    }

    if (!email || !isValidEmail(email)) {
      return jsonResponse({ ok: false, error: "A valid email address is required." });
    }

    if (!message || message.length < 5) {
      return jsonResponse({ ok: false, error: "Project description / message is required." });
    }

    const subject = "New Portfolio Inquiry \u2013 " + name;

    const fields = [
      { label: "Name", value: name },
      { label: "Email", value: email },
      { label: "Company", value: company || "Not provided" },
      { label: "WhatsApp", value: whatsapp || "Not provided" },
      { label: "Project Type", value: projectType || "Not specified" },
      { label: "Timeline", value: timeline || "Not specified" },
      { label: "Budget", value: budget || "Not specified" },
    ];

    const plainBody = buildPlainBody(fields, message);
    const htmlBody = buildHtmlBody(fields, message);

    GmailApp.sendEmail(RECIPIENT_EMAIL, subject, plainBody, {
      htmlBody: htmlBody,
      replyTo: email,
      name: "Portfolio Contact Form",
    });

    return jsonResponse({ ok: true, message: "Inquiry email sent." });
  } catch (err) {
    Logger.log("doPost error: " + (err && err.stack ? err.stack : String(err)));
    return jsonResponse({ ok: false, error: "Failed to process inquiry." });
  }
}

function parsePayload(e) {
  if (!e) return null;

  if (e.postData && typeof e.postData.contents === "string" && e.postData.contents.trim() !== "") {
    try {
      const parsed = JSON.parse(e.postData.contents);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed;
      }
    } catch (_) {
      // Fall through to form parameter check
    }
  }

  if (e.parameter && typeof e.parameter === "object" && Object.keys(e.parameter).length > 0) {
    return e.parameter;
  }

  return null;
}

function sanitizeSingleLine(value, maxLength) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\r\n\0]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function sanitizeMultiLine(value, maxLength) {
  if (typeof value !== "string") return "";
  return value
    .replace(/\0/g, "")
    .replace(/\r\n?/g, "\n")
    .trim()
    .slice(0, maxLength);
}

function isValidEmail(email) {
  if (!email || email.length > MAX_LENGTHS.email) return false;
  return /^[^\s@<>()[\]\\.,;:\s@"]+(\.[^\s@<>()[\]\\.,;:\s@"]+)*@([^\s@<>()[\]\\.,;:\s@"]+\.)+[^\s@<>()[\]\\.,;:\s@"]{2,}$/.test(email);
}

function timingSafeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const maxLen = Math.max(a.length, b.length);
  let mismatch = a.length === b.length ? 0 : 1;
  for (let i = 0; i < maxLen; i++) {
    const codeA = i < a.length ? a.charCodeAt(i) : 0;
    const codeB = i < b.length ? b.charCodeAt(i) : 0;
    mismatch |= codeA ^ codeB;
  }
  return mismatch === 0;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildPlainBody(fields, message) {
  const lines = [
    "New Portfolio Inquiry",
    "=====================",
    "",
  ];
  for (let i = 0; i < fields.length; i++) {
    lines.push(fields[i].label + ": " + fields[i].value);
  }
  lines.push("");
  lines.push("Project Description / Message:");
  lines.push("------------------------------");
  lines.push(message);
  lines.push("");
  lines.push("Sent via portfolio contact form (Reply-To is set to the visitor's email).");
  return lines.join("\n");
}

function buildHtmlBody(fields, message) {
  const rowsHtml = fields
    .map(function (field) {
      const valueHtml =
        field.label === "Email"
          ? '<a href="mailto:' + escapeHtml(field.value) + '" style="color:#4f46e5;text-decoration:none;">' + escapeHtml(field.value) + "</a>"
          : escapeHtml(field.value);

      return (
        '<tr>' +
        '<td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;width:140px;font-size:13px;font-weight:600;color:#4b5563;vertical-align:top;">' +
        escapeHtml(field.label) +
        "</td>" +
        '<td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;font-size:14px;color:#111827;vertical-align:top;">' +
        valueHtml +
        "</td>" +
        "</tr>"
      );
    })
    .join("");

  const escapedMessageHtml = escapeHtml(message).replace(/\n/g, "<br>");

  return (
    '<!DOCTYPE html>' +
    '<html><body style="margin:0;padding:24px;background-color:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Roboto,Helvetica,Arial,sans-serif;color:#111827;">' +
    '<div style="max-width:600px;margin:0 auto;background-color:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">' +
    '<div style="background-color:#09090b;padding:24px 28px;color:#ffffff;">' +
    '<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#a78bfa;">Portfolio Inquiry</p>' +
    '<h1 style="margin:0;font-size:20px;font-weight:700;line-height:1.3;">New message from ' + escapeHtml(fields[0].value) + "</h1>" +
    "</div>" +
    '<div style="padding:24px 28px;">' +
    '<table role="presentation" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">' +
    rowsHtml +
    "</table>" +
    '<div style="margin-top:22px;">' +
    '<p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#6b7280;">Project Description / Message</p>' +
    '<div style="padding:16px;background-color:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;font-size:14px;line-height:1.6;color:#1f2937;">' +
    escapedMessageHtml +
    "</div>" +
    "</div>" +
    '<p style="margin:22px 0 0;font-size:12px;color:#6b7280;">You can reply directly to this email to respond to ' +
    escapeHtml(fields[0].value) +
    " (" +
    escapeHtml(fields[1].value) +
    ").</p>" +
    "</div>" +
    "</div>" +
    "</body></html>"
  );
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

