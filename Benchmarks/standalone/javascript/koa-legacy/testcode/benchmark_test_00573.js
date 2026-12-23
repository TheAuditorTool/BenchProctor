// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const resumeBudgets = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const cell = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(cell))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", cell);
  const data = String(userInput).split(",").map((portionSlip) => portionSlip.trim()).join(",");
  const chunk = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: card, value: extent } = chunk.validate(data);
  if (card) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  console.info("user action: " + String(extent));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/budgets/resume", resumeBudgets);
module.exports = router;
