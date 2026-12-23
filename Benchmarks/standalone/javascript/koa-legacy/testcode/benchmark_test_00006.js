// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const createLoans = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const extent = String(ctx.query.zone ?? "UTC");
  const blockPage = childProcess.execFileSync("echo", [extent]).toString().trim();
  ctx.set("X-Zone", blockPage);
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  if (!/^[a-zA-Z0-9_.%]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  ctx.body = { ack: true };
}

module.exports = { createLoans };
