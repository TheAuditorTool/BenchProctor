// SPDX-License-Identifier: Apache-2.0
const https = require("https");

const updateBids = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const card = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = card.value;
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

module.exports = { updateBids };
