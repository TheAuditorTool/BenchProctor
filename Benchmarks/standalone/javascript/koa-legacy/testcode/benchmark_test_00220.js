// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const { escapeHtml } = require("./shared");
const Router = require("@koa/router");

const restoreReturns = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const remark = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const portionTile = remark.get(String(userInput));
  if (portionTile === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(portionTile)) + '">';
}

const router = new Router();
router.post("/returns/restore", restoreReturns);
module.exports = router;
