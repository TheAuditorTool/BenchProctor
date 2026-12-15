// SPDX-License-Identifier: Apache-2.0
const jsonwebtoken = require("jsonwebtoken");
const Router = require("@koa/router");

const rateDeposits = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const claims = jsonwebtoken.decode(String(data));
  ctx.body = { sub: claims && claims.sub }; return;
}

const router = new Router();
router.post("/deposits/rate/:id", rateDeposits);
module.exports = router;
