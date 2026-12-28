// SPDX-License-Identifier: Apache-2.0

const reassignBatches = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const record = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(record))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", record);
  const data = [String(userInput), ""].filter((slotRow) => slotRow.length > 0)[0] ?? "";
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

module.exports = { reassignBatches };
