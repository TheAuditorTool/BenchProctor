// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const resumeExpenses = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  fs.unlinkSync("/var/app/data/" + processed);
  ctx.body = { ack: true };
}

module.exports = { resumeExpenses };
