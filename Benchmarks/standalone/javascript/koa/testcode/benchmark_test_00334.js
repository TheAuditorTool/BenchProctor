// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const BenchmarkTest00334 = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(userInput);
  const data = readInput();
  const digest = await crypto.subtle.digest("SHA-256", Buffer.from(String(data)));
  ctx.body = { fingerprint: Buffer.from(digest).toString("hex") }; return;
}

module.exports = { BenchmarkTest00334 };
