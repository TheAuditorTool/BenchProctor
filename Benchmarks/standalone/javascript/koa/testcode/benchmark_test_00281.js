// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const confirmPortfolios = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  ctx.body = { ack: true };
}

module.exports = { confirmPortfolios };
