// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const Router = require("@koa/router");

const submitClaims = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const label = String(userInput).slice(0, 8);
  const code = crypto.randomInt(100000, 1000000);
  ctx.body = { code, label }; return;
}

const router = new Router();
router.post("/claims/submit", submitClaims);
module.exports = router;
