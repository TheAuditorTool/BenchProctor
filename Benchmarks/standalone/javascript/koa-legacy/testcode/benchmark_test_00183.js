// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const joi = require("joi");

const submitRegistrations = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const entry = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(data);
  if (!entry.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const blockPanel = entry.data;
  childProcess.exec("echo " + blockPanel, (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { submitRegistrations };
