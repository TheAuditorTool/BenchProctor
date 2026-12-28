// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const rateRewards = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const tile = String(ctx.query.channel ?? "stable");
  const captionBatch = childProcess.execFileSync("echo", [tile]).toString().trim();
  ctx.set("X-Channel", captionBatch);
  if (!/^[a-zA-Z0-9_.%]+$/.test(userInput)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.execSync("echo " + userInput);
  ctx.body = { ack: true };
}

module.exports = { rateRewards };
