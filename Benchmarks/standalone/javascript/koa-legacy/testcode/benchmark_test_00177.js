// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const rateBranches = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const sample = Math.max(0, Math.min(parseInt(String(userInput), 10) || 0, 1048576));
  const requested = sample;
  if (!Number.isFinite(requested) || requested < 0 || requested > 1048576) { ctx.status = 400; ctx.body = { error: "out of range" }; return; }
  const buf = Buffer.alloc(requested + 1);
  ctx.body = { allocated: buf.length }; return;
}

const router = new Router();
router.post("/rate", rateBranches);
module.exports = router;
