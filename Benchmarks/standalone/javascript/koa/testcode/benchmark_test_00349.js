// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const BenchmarkTest00349 = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const [data] = String(userInput).split(',');
  fs.writeFileSync("/var/uploads/" + data, "data");
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00349 };
