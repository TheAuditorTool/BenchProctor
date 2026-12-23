// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const joi = require("joi");

const schedulePortfolios = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const listing = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: entryField, value: summary } = listing.validate(data);
  if (entryField) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.spawnSync("sh", { input: "ls -l " + summary, encoding: "utf8" });
  ctx.body = { ack: true };
}

module.exports = { schedulePortfolios };
