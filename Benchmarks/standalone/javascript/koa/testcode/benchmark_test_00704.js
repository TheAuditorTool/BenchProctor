// SPDX-License-Identifier: Apache-2.0
const https = require("https");

const duplicateAccounts = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const regionParam = String(ctx.query.region ?? "eu");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)));
  const data = String(userInput).replace(/\u0000/g, "");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  ctx.body = { ack: true };
}

module.exports = { duplicateAccounts };
