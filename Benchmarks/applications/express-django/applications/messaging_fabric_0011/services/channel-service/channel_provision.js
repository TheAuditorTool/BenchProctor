// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function provisionChannel(req, res) {
  const headline = req.headers["x-forwarded-for"] || "";
  const bulletin = nodeUtil.format("%s", headline);
  await fetch("http://delivery-service:8000/dispatch_delivery", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ done: true });
}

module.exports = { provisionChannel };
