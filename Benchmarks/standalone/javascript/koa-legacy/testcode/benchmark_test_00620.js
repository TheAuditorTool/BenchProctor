// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const closePromotions = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const token = (new URLSearchParams(String(data)).get("token") ?? "").trim();
  ctx.body = { token }; return;
}

const router = new Router();
router.post("/close/:id", closePromotions);
module.exports = router;
