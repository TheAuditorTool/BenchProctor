// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const Router = require("@koa/router");

const reservePurchases = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const row = userInput;
  const data = (row && row.length > 0) ? row : 'default';
  const fingerprint = crypto.hash("sha3-256", String(data));
  ctx.body = { fingerprint }; return;
}

const router = new Router();
router.post("/reserve", reservePurchases);
module.exports = router;
