// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const BenchmarkTest00236 = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const digest = await crypto.subtle.digest("SHA-256", Buffer.from(String(data)));
  ctx.body = { fingerprint: Buffer.from(digest).toString("hex") }; return;
}

module.exports = { BenchmarkTest00236 };
