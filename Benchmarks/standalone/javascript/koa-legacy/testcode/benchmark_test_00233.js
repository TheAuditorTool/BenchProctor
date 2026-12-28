// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const joi = require("joi");

const splitPatients = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const regionParam = String(ctx.query.region ?? "eu");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((tile) => fs.readFileSync(path.join("/etc/app/tls/certs", tile))) }) });
  function assembleItem(blockBatch) { return String(blockBatch).normalize("NFC"); }
  const data = assembleItem(userInput);
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

module.exports = { splitPatients };
