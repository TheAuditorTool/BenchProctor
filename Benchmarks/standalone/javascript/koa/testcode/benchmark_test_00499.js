// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

const approveParcels = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const slot = String(ctx.query.zone ?? "UTC");
  const partLine = childProcess.execFileSync("echo", [slot]).toString().trim();
  ctx.set("X-Zone", partLine);
  const caption = [];
  for (const panel of String(userInput).split(',')) { if (panel !== '') { caption.push(panel); } }
  const data = caption.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  ctx.body = { ack: true };
}

module.exports = { approveParcels };
