// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function publishMessage(req, res) {
  const caption = req.headers["x-custom-header"] || "";
  const bulletin = nodeUtil.format("%s", caption);
  await fetch("http://digest-service:8000/roll_digest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ done: true });
}

module.exports = { publishMessage };
