// SPDX-License-Identifier: Apache-2.0
const https = require("https");

const updateUnits = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const data = `${userInput}`;
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  ctx.body = { ack: true };
}

module.exports = { updateUnits };
