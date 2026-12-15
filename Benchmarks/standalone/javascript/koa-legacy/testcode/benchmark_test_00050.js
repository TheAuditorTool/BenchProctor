// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const scheduleGrants = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  if (!/^[a-zA-Z0-9_.%]+$/.test(userInput)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = userInput;
  childProcess.spawnSync("sh", { input: "ls -l " + processed, encoding: "utf8" });
  ctx.body = { ack: true };
}

module.exports = scheduleGrants;
