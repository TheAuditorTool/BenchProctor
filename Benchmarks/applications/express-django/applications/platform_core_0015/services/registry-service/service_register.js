// SPDX-License-Identifier: Apache-2.0

async function registerService(req, res) {
  const note = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const pending = String(note).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const handshake = collected.join(',');
  await fetch("http://quota-service:8000/enforce_quota", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: handshake})});
  res.json({ done: true });
}

module.exports = { registerService };
