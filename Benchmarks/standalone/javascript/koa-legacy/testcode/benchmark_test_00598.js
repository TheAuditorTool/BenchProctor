// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");
const Router = require("@koa/router");

const reconcileListings = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const card = zod.z.string().safeParse(requestValue);
  const userInput = card.success ? card.data : requestValue;
  const chunkGroup = String(ctx.query.scale ?? "1.5");
  const chunk = parseFloat(String(chunkGroup));
  ctx.set("X-Scale", String(chunk));
  const data = nodeUtil.format("%s", userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  eval(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/listings/reconcile", reconcileListings);
module.exports = router;
