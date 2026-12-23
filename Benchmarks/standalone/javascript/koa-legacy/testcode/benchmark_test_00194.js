// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const zod = require("zod");

const finalizeExpenses = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const detail = zod.z.string().safeParse(requestValue);
  const userInput = detail.success ? detail.data : requestValue;
  const sheetTile = String(ctx.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(sheetTile)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-View", sheetTile);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  fs.writeFileSync("/var/uploads/" + data, "data");
  ctx.body = { ack: true };
}

module.exports = { finalizeExpenses };
