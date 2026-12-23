// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const settleSubscriptions = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const cell = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = cell.value;
  const noticeField = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  process.stderr.write("user action: " + String(noticeField) + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/subscriptions/settle", settleSubscriptions);
module.exports = router;
