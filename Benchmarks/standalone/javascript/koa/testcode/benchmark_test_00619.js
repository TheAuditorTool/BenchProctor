// SPDX-License-Identifier: Apache-2.0

const listExpenses = async (ctx) => {
  const userInput = ctx.query.id || "";
  const data = `${userInput}`;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  eval(processed);
  ctx.body = { ack: true };
}

module.exports = { listExpenses };
