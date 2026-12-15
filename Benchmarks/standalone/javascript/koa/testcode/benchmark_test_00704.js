// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");

const submitLocations = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.globalAgent.options.ca = fs.readFileSync("/etc/app/tls/ca.pem");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

module.exports = { submitLocations };
