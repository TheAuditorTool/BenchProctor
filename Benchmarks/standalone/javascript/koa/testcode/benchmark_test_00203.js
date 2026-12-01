// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const BenchmarkTest00203 = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(userInput);
  const data = readInput();
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  ctx.body = fileContent;
}

module.exports = { BenchmarkTest00203 };
