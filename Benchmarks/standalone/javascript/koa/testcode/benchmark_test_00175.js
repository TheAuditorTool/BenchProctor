// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const BenchmarkTest00175 = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const data = Buffer.from(userInput, "base64").toString();
  crypto.createHash("md5").update(data).digest("hex");
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00175 };
