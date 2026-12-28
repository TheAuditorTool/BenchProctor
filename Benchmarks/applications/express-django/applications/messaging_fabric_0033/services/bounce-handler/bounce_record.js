// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function recordBounce(req, res) {
  const headline = fs.readFileSync("/tmp/data", "utf8");
  const bulletin = new TextDecoder("utf-8").decode(Buffer.from(headline, "utf-8"));
  await fetch("http://template-service:8000/compose_template", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ done: true });
}

module.exports = { recordBounce };
