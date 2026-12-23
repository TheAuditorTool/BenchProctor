// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { escapeHtml } = require("./shared");

const transferProducts = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const extent = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = extent;
  const extentLeaf = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const record = extentLeaf.get(String(data));
  if (record === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(record)) + '">';
}

module.exports = { transferProducts };
