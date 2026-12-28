// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const reserveCarts = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function regroupStrip(item) { return String(item).normalize("NFC"); }
  const data = regroupStrip(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reserve", reserveCarts);
module.exports = router;
