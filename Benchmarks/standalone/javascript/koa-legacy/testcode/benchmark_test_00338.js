// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const estimateFacilities = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const [data] = String(userInput).split(',');
  childProcess.execFile("ls", ["-l", "--", String(data)], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { estimateFacilities };
