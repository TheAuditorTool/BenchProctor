// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const nodeUtil = require("util");

const pricePrices = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const data = nodeUtil.format("%s", userInput);
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  ctx.body = { ack: true };
}

module.exports = { pricePrices };
