// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const updateSubscriptions = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const caption = zod.z.string().safeParse(requestValue);
  const userInput = caption.success ? caption.data : requestValue;
  const textStrip = String(ctx.query.scale ?? "1.5");
  const excerpt = parseFloat(String(textStrip));
  ctx.set("X-Scale", String(excerpt));
  const data = [String(userInput), ""].filter((portion) => portion.length > 0)[0] ?? "";
  eval(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/subscriptions/update", updateSubscriptions);
module.exports = router;
