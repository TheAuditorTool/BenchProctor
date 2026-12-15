// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");

const detailArticles = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  ctx.body = { ack: true };
}

module.exports = { detailArticles };
