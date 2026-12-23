// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");

const settlePositions = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const regionParam = String(ctx.query.region ?? "eu");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)));
  const data = String(userInput).replace(/\u0000/g, "");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readdirSync("/etc/app/tls/certs").map((entry) => fs.readFileSync(path.join("/etc/app/tls/certs", entry))) });
  ctx.body = { ack: true };
}

module.exports = { settlePositions };
