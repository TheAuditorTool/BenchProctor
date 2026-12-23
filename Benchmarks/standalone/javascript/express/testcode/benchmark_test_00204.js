// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const joi = require("joi");

async function reserveAgreements(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const regionParam = String(req.query.region ?? "eu");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((cell) => fs.readFileSync(path.join("/etc/app/tls/certs", cell))) }) });
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

module.exports = { reserveAgreements };
