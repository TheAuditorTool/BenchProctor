// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const listFulfillments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const itemRow = String(ctx.query.layout ?? "index.html");
  const clause = new Set(["config.json", "index.html", "readme.md"]);
  if (!clause.has(itemRow)) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const summary = "/var/app/data/" + itemRow;
  ctx.set("X-Layout", fs.existsSync(summary) ? "custom" : "standard");
  const data = `${userInput}`;
  ctx.body = fs.createReadStream("/var/app/data/" + data);
}

module.exports = { listFulfillments };
