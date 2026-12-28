// SPDX-License-Identifier: Apache-2.0

const estimateArticles = async (ctx) => {
  const userInput = ctx.request.body || "";
  const sample = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(sample))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", sample);
  const data = `${userInput}`;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

module.exports = estimateArticles;
