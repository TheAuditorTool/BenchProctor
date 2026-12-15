// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function transformPayload(req, res) {
  const passage = req.body || "";
  const handshake = nodeUtil.format("%s", passage);
  await fetch("http://webhook-receiver:8000/accept_webhook", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ done: true });
}

module.exports = { transformPayload };
