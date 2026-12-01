// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const BenchmarkTest00107 = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  childProcess.execSync("echo " + userInput);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00107 };
