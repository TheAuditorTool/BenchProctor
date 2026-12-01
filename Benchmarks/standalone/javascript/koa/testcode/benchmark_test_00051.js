// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const BenchmarkTest00051 = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const data = decodeURIComponent(userInput);
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  ctx.body = fileContent;
}

module.exports = { BenchmarkTest00051 };
