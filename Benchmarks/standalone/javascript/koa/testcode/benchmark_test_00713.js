// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const activateCoupons = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  if (!/^[a-zA-Z0-9_.%]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  ctx.body = { ack: true };
}

module.exports = { activateCoupons };
