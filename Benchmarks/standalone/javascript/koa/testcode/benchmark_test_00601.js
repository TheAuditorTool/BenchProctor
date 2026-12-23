// SPDX-License-Identifier: Apache-2.0

const cancelCarriers = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const section = String(ctx.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(section))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order-By", section);
  const tileRecord = [];
  tileRecord.push(String(userInput));
  const data = tileRecord.join("");
  eval(data);
  ctx.body = { ack: true };
}

module.exports = { cancelCarriers };
