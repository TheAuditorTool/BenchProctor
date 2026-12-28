// SPDX-License-Identifier: Apache-2.0

const resumeShipments = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const memo = String(ctx.query.menu ?? "home");
  const clauseCard = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const snapshot = clauseCard.get(String(memo));
  if (snapshot === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Menu", snapshot);
  const summary = String(userInput).split(',').filter((segmentStrip) => segmentStrip.length > 0);
  const data = summary.join(' ');
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.redirect(data);
}

module.exports = { resumeShipments };
