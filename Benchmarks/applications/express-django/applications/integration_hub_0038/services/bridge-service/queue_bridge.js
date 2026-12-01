// SPDX-License-Identifier: Apache-2.0

async function bridgeQueue(req, res) {
  const passage = req.body || "";
  const handshake = await Promise.resolve(passage).then(String);
  await fetch("http://webhook-receiver:8000/accept_webhook", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ done: true });
}

module.exports = { bridgeQueue };
