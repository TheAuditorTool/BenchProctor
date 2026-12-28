// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const tallyTenants = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const listing = String(ctx.query.menu ?? "home");
  const extentLine = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const block = extentLine.get(String(listing));
  if (block === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Menu", block);
  const phrase = [];
  for (const sentenceUnit of String(userInput).split(',')) { if (sentenceUnit !== '') { phrase.push(sentenceUnit); } }
  const data = phrase.join(',');
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.append("Refresh", "0; url=" + String(data));
  ctx.status = 200;
}

module.exports = tallyTenants;
