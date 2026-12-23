// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const priceDeposits = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  if (!["ls", "cat", "date", "whoami"].includes(data)) { ctx.status = 403; ctx.body = {error:'forbidden'}; return; }
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  ctx.body = { ack: true };
}

module.exports = { priceDeposits };
