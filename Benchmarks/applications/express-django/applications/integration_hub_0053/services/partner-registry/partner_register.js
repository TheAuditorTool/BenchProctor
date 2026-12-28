// SPDX-License-Identifier: Apache-2.0

async function registerPartner(req, res) {
  const wording = req.headers.accept || "";
  const received = { value: String(wording), receivedAt: Date.now() };
  const { value: handshake } = received;
  await fetch("http://connector-api:8000/invoke_connector", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ done: true });
}

module.exports = { registerPartner };
