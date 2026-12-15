// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const reviewWarranties = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  ctx.respond = false;
  ctx.res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true }));
  ctx.body = { ack: true };
}

module.exports = { reviewWarranties };
