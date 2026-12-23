// SPDX-License-Identifier: Apache-2.0

const duplicateDepartments = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const clause = String(ctx.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(clause))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order-By", clause);
  const quoteUnit = [];
  quoteUnit.push(String(userInput));
  const data = quoteUnit.join("");
  const extent = parseFloat(String(data));
  eval(extent);
  ctx.body = { ack: true };
}

module.exports = duplicateDepartments;
