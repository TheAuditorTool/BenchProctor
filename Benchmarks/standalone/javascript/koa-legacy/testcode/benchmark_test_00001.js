// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const BenchmarkTest00001 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  if (!["ls", "cat", "date", "whoami"].includes(userInput)) { ctx.status = 403; ctx.body = {error:'forbidden'}; return; }
  const allowedBin = userInput;
  childProcess.exec("echo " + allowedBin, (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00001 };
