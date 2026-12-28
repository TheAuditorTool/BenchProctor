// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const closeBudgets = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const title = String(ctx.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(title))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Direction", title);
  const headingTile = String(userInput).split(',').filter((heading) => heading.length > 0);
  const data = headingTile.join(' ');
  childProcess.exec("echo " + data, (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { closeBudgets };
