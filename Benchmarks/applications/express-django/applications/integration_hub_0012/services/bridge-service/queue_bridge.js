// SPDX-License-Identifier: Apache-2.0

async function bridgeQueue(req, res) {
  const subtitle = req.headers.origin || "";
  const handshake = subtitle != null ? subtitle : '';
  await fetch("http://partner-registry:8000/register_partner", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ done: true });
}

module.exports = { bridgeQueue };
