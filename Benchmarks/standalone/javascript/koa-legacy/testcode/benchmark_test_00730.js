// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const showCategories = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const panelItem = String(ctx.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(panelItem)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Theme", panelItem);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(data);
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + cell + ",active\r\n";
}

module.exports = { showCategories };
