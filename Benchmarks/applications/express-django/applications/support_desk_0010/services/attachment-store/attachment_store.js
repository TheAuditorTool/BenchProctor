// SPDX-License-Identifier: Apache-2.0

async function storeAttachment(req, res) {
  const snippet = req.body?.field || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const inquiry = normalize(snippet);
  await fetch("http://sla-monitor:8000/check_sla", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: inquiry})});
  res.json({ done: true });
}

module.exports = { storeAttachment };
