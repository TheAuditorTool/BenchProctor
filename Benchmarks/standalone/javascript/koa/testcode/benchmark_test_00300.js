// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const BenchmarkTest00300 = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { parts.push(token); }
  const data = parts.join(',');
  const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(data)));
  ctx.body = { fingerprint: Buffer.from(digest).toString("hex") }; return;
}

module.exports = { BenchmarkTest00300 };
