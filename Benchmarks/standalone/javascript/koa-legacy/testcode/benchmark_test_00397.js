// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");

const resumeSuppliers = async (ctx) => {
  const userInput = ctx.request.body || "";
  const channelParam = String(ctx.query.channel ?? "web");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(channelParam)), { ca: fs.readdirSync("/etc/app/tls/certs").map((topic) => fs.readFileSync(path.join("/etc/app/tls/certs", topic))) });
  const data = String(userInput).replace(/\u0000/g, "");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readdirSync("/etc/app/tls/certs").map((stripLine) => fs.readFileSync(path.join("/etc/app/tls/certs", stripLine))) });
  ctx.body = { ack: true };
}

module.exports = { resumeSuppliers };
