// SPDX-License-Identifier: Apache-2.0

async function scheduleJob(req, res) {
  const blurb = req.query.id || "";
  const handshake = String(blurb).split(",").map((part) => part.trim()).join(",");
  await fetch("http://config-service:8000/rollout_config", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: handshake})});
  res.json({ done: true });
}

module.exports = { scheduleJob };
