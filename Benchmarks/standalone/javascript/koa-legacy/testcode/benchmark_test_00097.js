// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const BenchmarkTest00097 = async (ctx) => {
  const userInput = (ctx.request.files && ctx.request.files.file && ctx.request.files.file.name) || "";
  fs.writeFileSync("/var/uploads/" + userInput, "data");
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00097 };
