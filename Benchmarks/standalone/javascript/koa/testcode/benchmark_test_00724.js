// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const { escapeHtml } = require("./shared");

const resumeClinics = async (ctx) => {
  const userInput = ctx.query.id || "";
  const data = nodeUtil.format("%s", userInput);
  const chunk = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const fieldPiece = chunk.get(String(data));
  if (fieldPiece === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(fieldPiece)) + '">';
}

module.exports = { resumeClinics };
