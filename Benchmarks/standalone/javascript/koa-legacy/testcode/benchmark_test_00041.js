// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const planPrescriptions = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const sheet = userInput;
  const data = (sheet && sheet.length > 0) ? sheet : 'default';
  childProcess.exec("echo " + data, (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { planPrescriptions };
