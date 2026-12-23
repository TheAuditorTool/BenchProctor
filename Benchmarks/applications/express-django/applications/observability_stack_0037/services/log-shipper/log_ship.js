// SPDX-License-Identifier: Apache-2.0

async function shipLog(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const snippet = (await _cache.get("user_data")) || "";
  let gauge;
  try { gauge = JSON.parse(snippet).value || snippet; }
  catch (e) { gauge = snippet; }
  await fetch("http://alert-router:8000/route_alert", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: gauge})});
  res.json({ done: true });
}

module.exports = { shipLog };
