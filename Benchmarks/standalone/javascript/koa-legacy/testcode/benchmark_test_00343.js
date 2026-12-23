// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const joi = require("joi");
const Router = require("@koa/router");

const confirmInvoices = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const tile = String(ctx.query.chapter ?? "intro");
  const panelBlock = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(tile));
  ctx.set("X-Chapter", panelBlock);
  const sample = String(userInput).split(',').filter((listing) => listing.length > 0);
  const data = sample.join(' ');
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  net.connect(80, new URL(String(data)).hostname);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/invoices/confirm", confirmInvoices);
module.exports = router;
