// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const BenchmarkTest00077 = async (ctx) => {
  const userInput = ctx.request.body || "";
  const [data] = String(userInput).split(',');
  const token = crypto.randomBytes(16).toString("hex");
  ctx.body = { token, label: String(data) };
}

module.exports = { BenchmarkTest00077 };
