// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const BenchmarkTest00227 = async (ctx) => {
  const userInput = (ctx.request.files && ctx.request.files.file && ctx.request.files.file.name) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  crypto.createHash("md5").update(data).digest("hex");
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00227 };
