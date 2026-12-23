// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const extendClaims = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const cell = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = cell.value;
  const noteGroup = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  Object.assign(ctx.session, { data: String(noteGroup), expiresAt: Date.now() + 900000 });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/extend", extendClaims);
module.exports = router;
