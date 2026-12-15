// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const rescheduleArticles = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(userInput)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = userInput;
  console.info("user action: " + String(processed));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reschedule", rescheduleArticles);
module.exports = router;
