// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const BenchmarkTest00142 = async (ctx) => {
  const userInput = ctx.query.id || "";
  const data = Buffer.from(userInput, "hex").toString();
  const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(data)));
  ctx.body = { fingerprint: Buffer.from(digest).toString("hex") }; return;
}

module.exports = { BenchmarkTest00142 };
