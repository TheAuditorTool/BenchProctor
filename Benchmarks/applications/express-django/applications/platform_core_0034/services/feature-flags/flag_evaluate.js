// SPDX-License-Identifier: Apache-2.0

async function evaluateFlag(req, res) {
  const subtitle = req.params.id || "";
  const fields = new Map([["value", String(subtitle)]]);
  const handshake = fields.get("value") ?? "";
  await fetch("http://audit-log:8000/append_audit", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: handshake})});
  res.json({ done: true });
}

module.exports = { evaluateFlag };
