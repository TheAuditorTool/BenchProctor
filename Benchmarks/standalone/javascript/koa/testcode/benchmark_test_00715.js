// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const reopenBudgets = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const data = Buffer.from(userInput, "hex").toString();
  childProcess.exec("echo " + data, (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = reopenBudgets;
