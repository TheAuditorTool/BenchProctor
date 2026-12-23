// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const pauseTenants = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const item = String(userInput);
  const phrasePage = Object.freeze({ payload: item, size: Buffer.byteLength(item) });
  if (phrasePage.size > 1048576) { throw new RangeError("payload too large"); }
  const data = phrasePage.payload;
  const card = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const page = card.get(String(data));
  if (page === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("Location", String(page));
  ctx.status = 302;
}

module.exports = pauseTenants;
