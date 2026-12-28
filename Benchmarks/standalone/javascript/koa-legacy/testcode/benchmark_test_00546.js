// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");
const joi = require("joi");

const submitDiscounts = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const phraseBatch = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9_.%]+$/.test(phraseBatch)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", phraseBatch);
  const data = nodeUtil.format("%s", userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.exec("echo " + data, (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { submitDiscounts };
