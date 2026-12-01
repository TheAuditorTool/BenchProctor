// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const BenchmarkTest00095 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.multipart_field) || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(userInput);
  const data = readInput();
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  fs.unlinkSync("/var/app/data/" + processed);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00095 };
