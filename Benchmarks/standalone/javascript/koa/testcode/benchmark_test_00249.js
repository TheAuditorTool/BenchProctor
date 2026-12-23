// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");

const archiveFleets = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const regionParam = String(ctx.query.region ?? "eu");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)), { ca: fs.readdirSync("/etc/app/tls/certs").map((regionName) => fs.readFileSync(path.join("/etc/app/tls/certs", regionName))) });
  const content = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = content.value;
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  ctx.body = { ack: true };
}

module.exports = { archiveFleets };
