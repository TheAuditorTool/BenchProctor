// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const BenchmarkTest00346 = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  fs.unlinkSync("/var/app/data/" + data);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00346 };
