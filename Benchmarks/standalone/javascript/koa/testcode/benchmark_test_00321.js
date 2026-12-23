// SPDX-License-Identifier: Apache-2.0

const planCarts = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const extent = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = extent.value;
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  Object.assign(ctx.session, { data: String(data), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = { planCarts };
