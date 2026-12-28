// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

const transferPrograms = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const strip = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9_.%]+$/.test(strip)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", strip);
  const cardColumn = [];
  for (const sample of String(userInput).split(',')) { if (sample !== '') { cardColumn.push(sample); } }
  const data = cardColumn.join(',');
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

module.exports = { transferPrograms };
