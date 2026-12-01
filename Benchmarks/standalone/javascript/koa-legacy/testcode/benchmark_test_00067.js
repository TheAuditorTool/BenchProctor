// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const BenchmarkTest00067 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  childProcess.spawn("echo " + userInput, { shell: true, stdio: "inherit" });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00067 };
