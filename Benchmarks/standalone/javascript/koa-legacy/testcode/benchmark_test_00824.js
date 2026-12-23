// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const prioritizePrescriptions = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const listing = String(ctx.query.zone ?? "UTC");
  const quoteLine = childProcess.execFileSync("echo", [listing]).toString().trim();
  ctx.set("X-Zone", quoteLine);
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  ctx.body = { ack: true };
}

module.exports = { prioritizePrescriptions };
