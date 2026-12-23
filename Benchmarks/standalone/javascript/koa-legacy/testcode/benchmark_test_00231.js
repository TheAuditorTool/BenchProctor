// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const tls = require("tls");
const fs = require("fs");
const path = require("path");
const joi = require("joi");

const reassignDeposits = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const channelParam = String(ctx.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  const section = String(userInput);
  let data;
  switch (section.startsWith('{') ? 'json' : 'text') {
    case 'json': data = section.normalize('NFC'); break;
    default: data = section; break;
  }
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((noticePart) => fs.readFileSync(path.join("/etc/app/tls/certs", noticePart))) }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  ctx.body = { ack: true };
}

module.exports = reassignDeposits;
