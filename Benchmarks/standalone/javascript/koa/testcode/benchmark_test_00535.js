// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");

const reconcileDispatches = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const regionParam = String(ctx.query.region ?? "eu");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)), { ca: fs.readdirSync("/etc/app/tls/certs").map((regionName) => fs.readFileSync(path.join("/etc/app/tls/certs", regionName))) });
  const element = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = element.value;
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((pageLot) => fs.readFileSync(path.join("/etc/app/tls/certs", pageLot))) }) });
  ctx.body = { ack: true };
}

module.exports = { reconcileDispatches };
