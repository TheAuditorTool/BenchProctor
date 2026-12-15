// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");

const prioritizeCampaigns = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readdirSync("/etc/app/tls/certs").map((name) => fs.readFileSync(path.join("/etc/app/tls/certs", name))) });
  ctx.body = { ack: true };
}

module.exports = { prioritizeCampaigns };
