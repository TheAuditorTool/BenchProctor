// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const publishRegistrations = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const cell = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(cell))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", cell);
  const data = `${userInput}`;
  eval(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/publish", publishRegistrations);
module.exports = router;
