// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const BenchmarkTest00131 = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const payload = { get value() { return userInput; } };
  const data = payload.value;
  const token = crypto.randomInt(2 ** 47).toString(36) + crypto.randomInt(2 ** 47).toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { BenchmarkTest00131 };
