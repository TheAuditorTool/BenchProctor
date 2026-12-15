// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const rateEstimates = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const destinations = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(processed) }).end();
}

module.exports = { rateEstimates };
