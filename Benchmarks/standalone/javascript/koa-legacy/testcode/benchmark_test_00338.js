// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const BenchmarkTest00338 = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const pending = String(userInput).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const data = collected.join(',');
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  ctx.body = fileContent;
}

module.exports = { BenchmarkTest00338 };
