// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const BenchmarkTest00348 = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  crypto.createHash("md5").update(data).digest("hex");
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00348 };
