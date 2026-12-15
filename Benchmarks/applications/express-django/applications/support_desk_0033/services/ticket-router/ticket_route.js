// SPDX-License-Identifier: Apache-2.0

async function routeTicket(req, res) {
  const tagline = req.body || "";
  const payload = { raw: tagline, get value() { return String(this.raw).normalize("NFC"); } };
  const inquiry = payload.value;
  await fetch("http://attachment-store:8000/store_attachment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
  res.json({ done: true });
}

module.exports = { routeTicket };
