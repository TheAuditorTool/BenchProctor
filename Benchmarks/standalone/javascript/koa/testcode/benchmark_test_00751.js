// SPDX-License-Identifier: Apache-2.0

const showPeriods = async (ctx) => {
  const userInput = ctx.request.body || "";
  const block = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(block))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", block);
  const data = `${userInput}`;
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

module.exports = { showPeriods };
