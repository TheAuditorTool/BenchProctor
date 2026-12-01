// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const BenchmarkTest00274 = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  if (!["ls", "cat", "date", "whoami"].includes(userInput)) { ctx.status = 403; ctx.body = {error:'forbidden'}; return; }
  const allowedBin = userInput;
  childProcess.execSync("echo " + allowedBin);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00274 };
