// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const joi = require("joi");

async function showBenefits(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const channelParam = String(req.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((column) => fs.readFileSync(path.join("/etc/app/tls/certs", column))) }) });
  const tileRow = String(userInput);
  const phrase = Object.freeze({ payload: tileRow, size: Buffer.byteLength(tileRow) });
  if (phrase.size > 1048576) { throw new RangeError("payload too large"); }
  const data = phrase.payload;
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/benefits/show").post((req, res, next) => showBenefits(req, res).catch(next));
};
