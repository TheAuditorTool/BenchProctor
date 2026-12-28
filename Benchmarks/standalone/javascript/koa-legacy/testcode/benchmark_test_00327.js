// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const nodeUtil = require("util");
const zod = require("zod");
const Router = require("@koa/router");

const extendPatients = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portion = String(ctx.query.chapter ?? "intro");
  const pageStrip = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(portion));
  ctx.set("X-Chapter", pageStrip);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  net.connect(80, new URL(String(data)).hostname);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/extend", extendPatients);
module.exports = router;
