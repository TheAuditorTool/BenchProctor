// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const reopenPositions = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const content = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(content))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", content);
  const data = `${userInput}`;
  const tileRecord = parseFloat(String(data));
  eval(tileRecord);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/positions/reopen", reopenPositions);
module.exports = router;
