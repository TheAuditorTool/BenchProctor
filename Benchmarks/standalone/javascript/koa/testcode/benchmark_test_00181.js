// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const tls = require("tls");
const fs = require("fs");
const joi = require("joi");
const Router = require("@koa/router");

const batchMemberships = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const regionParam = String(ctx.query.region ?? "eu");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  function convertRecord(posting) { return String(posting).normalize("NFC"); }
  const data = convertRecord(userInput);
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: false }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/memberships/batch", batchMemberships);
module.exports = router;
