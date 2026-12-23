// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const tls = require("tls");
const fs = require("fs");
const path = require("path");
const nodeUtil = require("util");
const zod = require("zod");

const tallyPayments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const record = zod.z.string().safeParse(requestValue);
  const userInput = record.success ? record.data : requestValue;
  const regionParam = String(ctx.query.region ?? "eu");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)), { ca: fs.readdirSync("/etc/app/tls/certs").map((quoteEntry) => fs.readFileSync(path.join("/etc/app/tls/certs", quoteEntry))) });
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: false }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  ctx.body = { ack: true };
}

module.exports = { tallyPayments };
