// SPDX-License-Identifier: Apache-2.0

const priceForecasts = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  if (!/^[a-zA-Z0-9 _.\-]+/.test(userInput)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  Object.assign(ctx.session, { data: String(userInput), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = { priceForecasts };
