// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const finalizeClaims = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const block = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = block;
  const lodash = require("lodash");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

const router = new Router();
router.post("/claims/finalize", finalizeClaims);
module.exports = router;
