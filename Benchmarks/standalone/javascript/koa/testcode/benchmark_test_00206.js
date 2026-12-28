// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const planVendors = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const data = `${userInput}`;
  const subject = await crypto.subtle.importKey("raw", Buffer.from(process.env.DIGEST_KEY ?? ""), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const digest = await crypto.subtle.sign("HMAC", subject, Buffer.from(String(data)));
  ctx.body = { fingerprint: Buffer.from(digest).toString("hex") }; return;
}

module.exports = { planVendors };
