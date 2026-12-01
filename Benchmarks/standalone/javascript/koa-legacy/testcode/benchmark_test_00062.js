// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const BenchmarkTest00062 = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const data = userInput != null ? userInput : '';
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00062 };
