// SPDX-License-Identifier: Apache-2.0

async function acceptWebhook(req, res) {
  const synopsis = req.params.id || "";
  const parts = [];
  for (const token of String(synopsis).split(',')) { if (token !== '') { parts.push(token); } }
  const handshake = parts.join(',');
  await fetch("http://connector-api:8000/invoke_connector", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ done: true });
}

module.exports = { acceptWebhook };
