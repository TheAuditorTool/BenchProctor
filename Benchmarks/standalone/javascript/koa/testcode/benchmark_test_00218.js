// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const BenchmarkTest00218 = async (ctx) => {
  const userInput = ctx.params.id || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  const digest = await crypto.subtle.digest("SHA-256", Buffer.from(String(data)));
  ctx.body = { fingerprint: Buffer.from(digest).toString("hex") }; return;
}

module.exports = { BenchmarkTest00218 };
