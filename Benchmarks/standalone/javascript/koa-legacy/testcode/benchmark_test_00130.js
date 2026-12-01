// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const BenchmarkTest00130 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  childProcess.exec("echo " + userInput, (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00130 };
