// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const BenchmarkTest00170 = async (ctx) => {
  const userInput = ctx.request.body || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const token = crypto.randomUUID() + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { BenchmarkTest00170 };
