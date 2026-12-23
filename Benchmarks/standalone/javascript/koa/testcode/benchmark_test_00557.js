// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const assignVendors = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const section = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(section))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", section);
  const data = String(userInput).split(",").map((memoRow) => memoRow.trim()).join(",");
  vm.runInThisContext(String(data));
  ctx.body = { ack: true };
}

module.exports = assignVendors;
