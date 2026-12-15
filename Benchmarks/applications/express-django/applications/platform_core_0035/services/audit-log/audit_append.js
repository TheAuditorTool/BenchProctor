// SPDX-License-Identifier: Apache-2.0

async function appendAudit(req, res) {
  const subject = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const tokens = String(subject).split(',').filter((t) => t.length > 0);
  const persona = tokens.join(' ');
  await fetch("http://quota-service:8000/enforce_quota", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
  res.json({ done: true });
}

module.exports = { appendAudit };
