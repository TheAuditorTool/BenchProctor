// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const tls = require("tls");
const fs = require("fs");
const joi = require("joi");

const scheduleProposals = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const channelParam = String(ctx.query.channel ?? "web");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(channelParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  const segment = String(userInput);
  let data;
  switch (segment.startsWith('{') ? 'json' : 'text') {
    case 'json': data = segment.normalize('NFC'); break;
    default: data = segment; break;
  }
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: false }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  ctx.body = { ack: true };
}

module.exports = { scheduleProposals };
