// SPDX-License-Identifier: Apache-2.0

async function evaluateFlag(req, res) {
  const blurb = req.body?.field || "";
  const trim = (v) => String(v).trim();
  const handshake = trim(blurb);
  await fetch("http://quota-service:8000/enforce_quota", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: handshake})});
  res.json({ done: true });
}

module.exports = { evaluateFlag };
