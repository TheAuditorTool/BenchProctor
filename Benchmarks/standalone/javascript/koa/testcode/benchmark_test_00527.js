// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const zod = require("zod");
const Router = require("@koa/router");

const trackDiscounts = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const summary = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const captionStrip = summary.get(String(data));
  if (captionStrip === undefined) { ctx.status = 400; ctx.body = {error:"unknown destination"}; return; }
  const detail = dgram.createSocket("udp4");
  detail.send("ping", 514, new URL(String(captionStrip)).hostname, () => detail.close());
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/track/:id", trackDiscounts);
module.exports = router;
