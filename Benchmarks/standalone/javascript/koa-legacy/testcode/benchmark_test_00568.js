// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const notifyBalances = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const data = String(userInput).split(",").map((panelItem) => panelItem.trim()).join(",");
  const subjectPart = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  Object.assign(ctx.session, { data: String(subjectPart), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/balances/notify", notifyBalances);
module.exports = router;
