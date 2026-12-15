// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const holdPayouts = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const data = decodeURIComponent(userInput);
  childProcess.exec("echo " + data, (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { holdPayouts };
