// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const { escapeHtml } = require("./shared");

const reserveExpenses = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const summary = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = summary;
  const fragmentTile = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const cardPiece = fragmentTile.get(String(data));
  if (cardPiece === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(cardPiece)) + '">';
}

module.exports = { reserveExpenses };
