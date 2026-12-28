// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const rankTransfers = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sampleRow = new Set(["config.json", "index.html", "readme.md"]);
  if (!sampleRow.has(userInput)) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const checkedPath = "/var/app/data/" + userInput;
  fs.writeFileSync(checkedPath, "data");
  ctx.body = { ack: true };
}

module.exports = { rankTransfers };
