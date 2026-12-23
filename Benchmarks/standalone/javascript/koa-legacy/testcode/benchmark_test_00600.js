// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const activateGrants = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const snapshot = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(snapshot))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", snapshot);
  const data = decodeURIComponent(userInput);
  childProcess.execSync("echo " + data);
  ctx.body = { ack: true };
}

module.exports = { activateGrants };
