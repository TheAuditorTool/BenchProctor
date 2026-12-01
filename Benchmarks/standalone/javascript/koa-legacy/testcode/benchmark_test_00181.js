// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const BenchmarkTest00181 = async (ctx) => {
  const userInput = ctx.request.body || "";
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = userInput;
  fs.unlinkSync("/var/app/data/" + processed);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00181 };
