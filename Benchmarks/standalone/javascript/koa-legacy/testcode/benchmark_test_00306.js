// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const batchAgreements = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const heading = String(ctx.query.zoom ?? "1");
  const blockLeaf = parseFloat(String(heading));
  ctx.set("X-Zoom", String(blockLeaf));
  const notice = new Map([["value", String(userInput)]]);
  const data = notice.get("value") ?? "";
  ctx.app.context.announcement = String(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/batch", batchAgreements);
module.exports = router;
