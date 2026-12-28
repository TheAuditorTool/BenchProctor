// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const activateMemberships = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunk = [];
  for (const chunkGroup of String(userInput).split(',')) { if (chunkGroup !== '') { chunk.push(chunkGroup); } }
  const data = chunk.join(',');
  const clause = new Set(["config.json", "index.html", "readme.md"]);
  if (!clause.has(data)) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const checkedPath = "/var/app/data/" + data;
  fs.copyFileSync(checkedPath, "/var/app/exports/latest-report.txt");
  ctx.body = { ack: true };
}

module.exports = { activateMemberships };
