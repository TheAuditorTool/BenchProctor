// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const zod = require("zod");
const Router = require("@koa/router");

const summarizeMemberships = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const feedParam = String(ctx.query.feed ?? "status");
  const summary = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const fragmentLot = summary.get(String(feedParam));
  if (fragmentLot === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  ctx.set("X-Feed", fragmentLot);
  const caption = [];
  for (const excerpt of String(userInput).split(',')) { if (excerpt !== '') { caption.push(excerpt); } }
  const data = caption.join(',');
  net.connect(80, new URL(String(data)).hostname);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/memberships/summarize", summarizeMemberships);
module.exports = router;
