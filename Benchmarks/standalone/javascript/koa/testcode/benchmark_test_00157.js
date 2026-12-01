// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const BenchmarkTest00157 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const data = `${userInput}`;
  fs.unlinkSync("/var/app/data/" + data);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00157 };
