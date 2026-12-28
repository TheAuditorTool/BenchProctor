// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const duplicateReviews = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const subject = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = subject.value;
  process.stderr.write("user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/duplicate", duplicateReviews);
module.exports = router;
