// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const BenchmarkTest00297 = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const data = String(userInput).slice(0, 200);
  const token = crypto.randomBytes(16).toString("hex");
  ctx.body = { token, label: String(data) };
}

module.exports = { BenchmarkTest00297 };
