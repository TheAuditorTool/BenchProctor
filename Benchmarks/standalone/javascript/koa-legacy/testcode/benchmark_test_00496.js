// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const joi = require("joi");

const extendLessons = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const regionParam = String(ctx.query.region ?? "eu");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((sentenceItem) => fs.readFileSync(path.join("/etc/app/tls/certs", sentenceItem))) }) });
  const fieldPart = [];
  fieldPart.push(String(userInput));
  const data = fieldPart.join("");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  ctx.body = { ack: true };
}

module.exports = { extendLessons };
