// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");

const detailInspections = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const posting = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(posting))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", posting);
  const data = nodeUtil.format("%s", userInput);
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  ctx.body = { ack: true };
}

module.exports = { detailInspections };
