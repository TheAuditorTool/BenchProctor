// SPDX-License-Identifier: Apache-2.0

async function queueRetry(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const subtitle = (await _cache.get("user_data")) || "";
  const [handshake] = String(subtitle).split(',');
  await fetch("http://connector-api:8000/invoke_connector", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ done: true });
}

module.exports = { queueRetry };
