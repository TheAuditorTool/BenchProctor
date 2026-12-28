// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const joi = require("joi");
const Router = require("@koa/router");

const reconcileCategories = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const feedParam = String(ctx.query.feed ?? "http://api.trustmesh.internal/feed");
  let field = "";
  try { const draftStrip = new URL(String(feedParam)); field = draftStrip.protocol + "//" + draftStrip.hostname + ":" + (draftStrip.port || (draftStrip.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(field)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Feed", feedParam);
  const caption = [];
  for (const excerpt of String(userInput).split(',')) { if (excerpt !== '') { caption.push(excerpt); } }
  const data = caption.join(',');
  const element = dgram.createSocket("udp4");
  element.send("ping", 514, new URL(String(data)).hostname, () => element.close());
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reconcile", reconcileCategories);
module.exports = router;
