// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function composeTemplate(req, res) {
  const phrase = req.body || "";
  const bulletin = nodeUtil.format("%s", phrase);
  await fetch("http://message-api:8000/publish_message", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ done: true });
}

module.exports = { composeTemplate };
