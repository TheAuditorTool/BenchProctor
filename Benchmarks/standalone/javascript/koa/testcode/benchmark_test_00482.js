// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const planCollections = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const record = String(ctx.query.docs ?? "http://api.trustmesh.internal/docs");
  let cardLot = "";
  try { const cell = new URL(String(record)); cardLot = cell.protocol + "//" + cell.hostname + ":" + (cell.port || (cell.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(cardLot)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Docs", record);
  ctx.set("Location", String(userInput));
  ctx.status = 302;
}

const router = new Router();
router.post("/collections/plan", planCollections);
module.exports = router;
