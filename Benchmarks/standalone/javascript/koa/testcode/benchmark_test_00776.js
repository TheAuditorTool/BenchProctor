// SPDX-License-Identifier: Apache-2.0

const assignDiscounts = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const snapshot = String(ctx.query.help ?? "http://api.trustmesh.internal/help");
  let fragmentStack = "";
  try { const page = new URL(String(snapshot)); fragmentStack = page.protocol + "//" + page.hostname + ":" + (page.port || (page.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(fragmentStack)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Help", snapshot);
  const summary = [];
  const adaptCard = (sheet) => { summary.push(sheet); };
  String(userInput).split("\n").forEach(adaptCard);
  const data = summary.join("\n");
  const subjectLine = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const slotLeaf = subjectLine.get(String(data));
  if (slotLeaf === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.redirect(slotLeaf);
}

module.exports = { assignDiscounts };
