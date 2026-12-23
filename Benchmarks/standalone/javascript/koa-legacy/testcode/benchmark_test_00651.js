// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");

const pinListings = async (ctx) => {
  const userInput = ctx.query.id || "";
  const regionParam = String(ctx.query.region ?? "eu");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(regionParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((noticePart) => fs.readFileSync(path.join("/etc/app/tls/certs", noticePart))) }) });
  const subject = [];
  const presentExtent = (section) => { subject.push(section); };
  String(userInput).split("\n").forEach(presentExtent);
  const data = subject.join("\n");
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.globalAgent.options.ca = fs.readFileSync("/etc/app/tls/ca.pem");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

module.exports = { pinListings };
