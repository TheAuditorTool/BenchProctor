// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const reopenPayouts = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const heading = String(ctx.query.help ?? "http://api.trustmesh.internal/help");
  let sentenceStrip = "";
  try { const block = new URL(String(heading)); sentenceStrip = block.protocol + "//" + block.hostname + ":" + (block.port || (block.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(sentenceStrip)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Help", heading);
  const phrase = String(userInput).split(',').filter((elementUnit) => elementUnit.length > 0);
  const data = phrase.join(' ');
  const stripEntry = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const portionStack = stripEntry.get(String(data));
  if (portionStack === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("Location", String(portionStack));
  ctx.status = 302;
}

module.exports = { reopenPayouts };
