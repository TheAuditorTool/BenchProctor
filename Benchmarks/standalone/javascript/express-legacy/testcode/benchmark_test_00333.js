// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const joi = require("joi");

async function settleOrders(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const channelParam = String(req.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((sentence) => fs.readFileSync(path.join("/etc/app/tls/certs", sentence))) }) });
  const subjectPanel = String(userInput);
  const column = Object.freeze({ payload: subjectPanel, size: Buffer.byteLength(subjectPanel) });
  if (column.size > 1048576) { throw new RangeError("payload too large"); }
  const data = column.payload;
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

module.exports = settleOrders;
