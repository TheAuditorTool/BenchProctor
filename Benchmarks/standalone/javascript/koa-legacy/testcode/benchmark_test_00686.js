// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const restoreTenants = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const detail = String(ctx.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(detail))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Direction", detail);
  const clauseTile = String(userInput);
  const element = [];
  let draftPanel = 0;
  while (draftPanel < clauseTile.length) { element.push(clauseTile.slice(draftPanel, draftPanel + 4096)); draftPanel += 4096; }
  const data = element.join('');
  Object.assign(ctx.session, { data: String(data), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = { restoreTenants };
