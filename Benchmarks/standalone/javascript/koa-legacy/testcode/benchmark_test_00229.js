// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const BenchmarkTest00229 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const pending = String(userInput).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const data = collected.join(',');
  fs.unlinkSync("/var/app/data/" + data);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00229 };
