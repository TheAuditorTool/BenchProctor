// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const unlockTasks = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const chunk = String(ctx.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(chunk)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Theme", chunk);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const cell = String(data);
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + cell + ",active\r\n";
}

module.exports = { unlockTasks };
