// SPDX-License-Identifier: Apache-2.0
const tls = require("tls");

const reconcileSeasons = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const phrase = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(phrase);
  const userInput = phrase.value;
  const fieldRow = [];
  const composeTile = (chunk) => { fieldRow.push(chunk); };
  String(userInput).split("\n").forEach(composeTile);
  const data = fieldRow.join("\n");
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: false }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  ctx.body = { ack: true };
}

module.exports = reconcileSeasons;
