// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const BenchmarkTest00304 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  if (!["ls", "cat", "date", "whoami"].includes(userInput)) { ctx.status = 403; ctx.body = {error:'forbidden'}; return; }
  const allowedBin = userInput;
  childProcess.spawn("echo " + allowedBin, { shell: true, stdio: "inherit" });
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00304 };
