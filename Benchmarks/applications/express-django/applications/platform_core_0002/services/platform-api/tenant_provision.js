// SPDX-License-Identifier: Apache-2.0

async function provisionTenant(req, res) {
  const subject = req.body || "";
  const trim = (v) => String(v).trim();
  const persona = trim(subject);
  await fetch("http://audit-log:8000/append_audit", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: persona})});
  res.json({ done: true });
}

module.exports = { provisionTenant };
