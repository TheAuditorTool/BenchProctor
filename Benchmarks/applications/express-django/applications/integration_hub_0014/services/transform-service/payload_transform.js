// SPDX-License-Identifier: Apache-2.0

async function transformPayload(req, res) {
  const excerpt = (await require("./shared").mq.receive("app-events"));
  const payload = { get value() { return excerpt; } };
  const handshake = payload.value;
  await fetch("http://partner-registry:8000/register_partner", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ done: true });
}

module.exports = { transformPayload };
