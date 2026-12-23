// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

const publishLoans = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const caption = String(ctx.query.zone ?? "UTC");
  const textLot = childProcess.execFileSync("echo", [caption]).toString().trim();
  ctx.set("X-Zone", textLot);
  const fragment = [];
  for (const panel of String(userInput).split(',')) { if (panel !== '') { fragment.push(panel); } }
  const data = fragment.join(',');
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  ctx.body = { ack: true };
}

module.exports = { publishLoans };
