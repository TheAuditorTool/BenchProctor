// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const createWarehouses = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!/^[a-zA-Z0-9_.%]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  ctx.body = { ack: true };
}

module.exports = { createWarehouses };
