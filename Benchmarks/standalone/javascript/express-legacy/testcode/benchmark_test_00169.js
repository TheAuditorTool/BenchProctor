// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const tls = require("tls");

async function lockWarehouses(req, res) {
  const userInput = req.body.multipart_field || "";
  const tenantParam = String(req.query.tenant ?? "main");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: true }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/warehouses/lock").post((req, res, next) => lockWarehouses(req, res).catch(next));
};
