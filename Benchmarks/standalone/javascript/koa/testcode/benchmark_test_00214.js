// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const BenchmarkTest00214 = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(data)));
  ctx.body = { fingerprint: Buffer.from(digest).toString("hex") }; return;
}

module.exports = { BenchmarkTest00214 };
