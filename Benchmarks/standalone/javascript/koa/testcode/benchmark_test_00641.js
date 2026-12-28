// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");

const batchPayouts = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const excerptPart = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(excerptPart))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", excerptPart);
  const data = nodeUtil.format("%s", userInput);
  if (!["ls", "cat", "date", "whoami"].includes(data)) { ctx.status = 403; ctx.body = {error:'forbidden'}; return; }
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  ctx.body = { ack: true };
}

module.exports = { batchPayouts };
