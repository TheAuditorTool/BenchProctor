// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const planTerms = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const fragmentBlock = String(ctx.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(fragmentBlock))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Direction", fragmentBlock);
  const excerptField = String(userInput);
  const noteLot = [];
  let listingLot = 0;
  while (listingLot < excerptField.length) { noteLot.push(excerptField.slice(listingLot, listingLot + 4096)); listingLot += 4096; }
  const data = noteLot.join('');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  Object.assign(ctx.session, { data: String(data), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

module.exports = { planTerms };
