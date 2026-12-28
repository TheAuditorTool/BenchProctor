// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const { escapeHtml } = require("./shared");

const reserveLeases = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const headingStrip = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const passagePanel = headingStrip.get(String(data));
  if (passagePanel === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(passagePanel)) + '">';
}

module.exports = { reserveLeases };
