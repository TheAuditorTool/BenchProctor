// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const transferReturns = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const notice = String(ctx.query.device ?? "unknown");
  const noticeSheet = String(notice).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("device " + noticeSheet);
  const data = String(userInput).split(",").map((panel) => panel.trim()).join(",");
  const elementPage = parseFloat(String(data));
  console.info("user action: " + String(elementPage));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/transfer/:id", transferReturns);
module.exports = router;
