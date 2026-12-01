// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const BenchmarkTest00253 = async (ctx) => {
  const userInput = ctx.query.id || "";
  const token = crypto.randomUUID() + "-" + String(userInput).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { BenchmarkTest00253 };
