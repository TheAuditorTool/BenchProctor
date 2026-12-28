// SPDX-License-Identifier: Apache-2.0
const tls = require("tls");
const fs = require("fs");
const path = require("path");

const reconcileRefunds = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const page = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(page);
  const userInput = page.value;
  const stripBlock = [];
  const recastStrip = (chunk) => { stripBlock.push(chunk); };
  String(userInput).split("\n").forEach(recastStrip);
  const data = stripBlock.join("\n");
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((notice) => fs.readFileSync(path.join("/etc/app/tls/certs", notice))) }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  ctx.body = { ack: true };
}

module.exports = reconcileRefunds;
