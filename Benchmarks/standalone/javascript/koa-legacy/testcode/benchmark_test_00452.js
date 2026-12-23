// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const reviewDevices = async (ctx) => {
  const userInput = ctx.query.id || "";
  const listing = String(ctx.query.scale ?? "1.5");
  const itemRow = parseFloat(String(listing));
  ctx.set("X-Scale", String(itemRow));
  const paragraph = [];
  const presentGroup = (page) => { paragraph.push(page); };
  String(userInput).split("\n").forEach(presentGroup);
  const data = paragraph.join("\n");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  vm.runInThisContext(String(data));
  ctx.body = { ack: true };
}

module.exports = { reviewDevices };
