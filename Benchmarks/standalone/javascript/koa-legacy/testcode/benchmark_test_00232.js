// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const BenchmarkTest00232 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const [data] = String(userInput).split(',');
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  fs.writeFileSync("/var/uploads/" + processed, "data");
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00232 };
