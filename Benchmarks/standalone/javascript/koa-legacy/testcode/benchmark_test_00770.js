// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const Router = require("@koa/router");

const holdGuests = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const card = String(ctx.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(card))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order-By", card);
  const data = String(userInput).replace(/\u0000/g, "");
  const portionSlip = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.compileFunction(String(portionSlip))();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/guests/hold", holdGuests);
module.exports = router;
