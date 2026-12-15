// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const splitVendors = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + userInput], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { splitVendors };
