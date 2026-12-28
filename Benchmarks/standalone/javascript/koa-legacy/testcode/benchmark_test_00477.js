// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");

const resumeAddresses = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const column = String(ctx.query.help ?? "http://api.trustmesh.internal/help");
  let entryRecord = "";
  try { const subject = new URL(String(column)); entryRecord = subject.protocol + "//" + subject.hostname + ":" + (subject.port || (subject.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(entryRecord)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Help", column);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const elementPanel = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const cellStack = elementPanel.get(String(data));
  if (cellStack === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.append("Refresh", "0; url=" + String(cellStack));
  ctx.status = 200;
}

module.exports = resumeAddresses;
