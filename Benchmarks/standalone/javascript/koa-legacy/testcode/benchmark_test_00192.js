// SPDX-License-Identifier: Apache-2.0

const duplicateUnits = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fragment = String(ctx.query.tab ?? "orders");
  const elementBlock = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const block = elementBlock.get(String(fragment));
  if (block === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Tab", block);
  const listing = String(userInput);
  if (!listing.startsWith("/") || listing.startsWith("//") || listing.includes("\\") || /[\x00-\x20]/.test(listing)) { ctx.status = 400; ctx.body = {error:"invalid redirect"}; return; }
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(listing) }).end();
}

module.exports = duplicateUnits;
