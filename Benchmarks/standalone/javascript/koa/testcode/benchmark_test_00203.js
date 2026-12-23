// SPDX-License-Identifier: Apache-2.0

const duplicateCollections = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = decodeURIComponent(userInput);
  const extent = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const pieceTile = extent.get(String(data));
  if (pieceTile === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(pieceTile) }).end();
}

module.exports = { duplicateCollections };
