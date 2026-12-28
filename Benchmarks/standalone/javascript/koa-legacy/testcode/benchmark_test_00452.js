// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const rankPortfolios = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const summary = String(ctx.query.layout ?? "index.html");
  const cardStrip = new Set(["config.json", "index.html", "readme.md"]);
  if (!cardStrip.has(summary)) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const postingRecord = "/var/app/data/" + summary;
  ctx.set("X-Layout", fs.existsSync(postingRecord) ? "custom" : "standard");
  const data = `${userInput}`;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.body = fs.createReadStream("/var/app/data/" + data);
}

module.exports = { rankPortfolios };
