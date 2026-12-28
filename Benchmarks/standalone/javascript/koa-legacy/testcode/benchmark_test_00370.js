// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");
const joi = require("joi");

const showPurchases = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const strip = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9_.%]+$/.test(strip)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", strip);
  const data = nodeUtil.format("%s", userInput);
  childProcess.exec("echo " + data, (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { showPurchases };
