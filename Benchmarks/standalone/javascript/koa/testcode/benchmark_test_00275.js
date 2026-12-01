// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const BenchmarkTest00275 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  childProcess.execSync("echo " + userInput);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00275 };
