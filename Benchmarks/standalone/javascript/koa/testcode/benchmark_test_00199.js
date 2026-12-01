// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const BenchmarkTest00199 = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const data = `${userInput}`;
  const token = crypto.randomInt(2 ** 47).toString(36) + crypto.randomInt(2 ** 47).toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { BenchmarkTest00199 };
