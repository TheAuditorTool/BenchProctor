// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

const cancelCredits = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const extent = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(extent))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", extent);
  const data = String(userInput).split(",").map((captionSheet) => captionSheet.trim()).join(",");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  vm.runInThisContext(String(data));
  ctx.body = { ack: true };
}

module.exports = { cancelCredits };
