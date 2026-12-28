// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

const activateCarts = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  const remarkStrip = await crypto.subtle.importKey("raw", Buffer.from(process.env.DIGEST_KEY ?? ""), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const digest = await crypto.subtle.sign("HMAC", remarkStrip, Buffer.from(String(data)));
  ctx.body = { fingerprint: Buffer.from(digest).toString("hex") }; return;
}

module.exports = { activateCarts };
