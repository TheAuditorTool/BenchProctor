// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const notifyCoupons = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(",").map((item) => item.trim()).join(",");
  ctx.append("Refresh", "0; url=" + String(data));
  ctx.status = 200;
}

const router = new Router();
router.post("/notify", notifyCoupons);
module.exports = router;
