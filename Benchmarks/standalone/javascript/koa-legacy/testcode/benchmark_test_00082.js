// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const BenchmarkTest00082 = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  crypto.createHash("sha256").update(data).digest("hex");
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00082 };
