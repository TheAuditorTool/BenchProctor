// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const BenchmarkTest00063 = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const [data] = String(userInput).split(',');
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00063 };
