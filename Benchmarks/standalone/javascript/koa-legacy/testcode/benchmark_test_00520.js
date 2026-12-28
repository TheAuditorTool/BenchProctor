// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");

const unlockCustomers = async (ctx) => {
  const userInput = ctx.request.body || "";
  const channelParam = String(ctx.query.channel ?? "web");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(channelParam)), { ca: fs.readdirSync("/etc/app/tls/certs").map((remark) => fs.readFileSync(path.join("/etc/app/tls/certs", remark))) });
  const data = String(userInput).replace(/\u0000/g, "");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  ctx.body = { ack: true };
}

module.exports = { unlockCustomers };
