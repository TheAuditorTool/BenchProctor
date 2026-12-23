// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");

const archiveContacts = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const regionParam = String(ctx.query.region ?? "eu");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  const data = `${userInput}`;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readdirSync("/etc/app/tls/certs").map((section) => fs.readFileSync(path.join("/etc/app/tls/certs", section))) });
  ctx.body = { ack: true };
}

module.exports = { archiveContacts };
