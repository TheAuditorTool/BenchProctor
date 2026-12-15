// SPDX-License-Identifier: Apache-2.0

const createReviews = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const destinations = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(processed) }).end();
}

module.exports = createReviews;
