// SPDX-License-Identifier: Apache-2.0

async function registerPartner(req, res) {
  const phrase = req.headers["x-custom-header"] || "";
  const pending = String(phrase).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const handshake = collected.join(',');
  await fetch("http://mapping-store:8000/map_field", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ done: true });
}

module.exports = { registerPartner };
