// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const Router = require("@koa/router");

const transferSuppliers = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const page = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(page))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", page);
  const segmentUnit = [];
  segmentUnit.push(String(userInput));
  const data = segmentUnit.join("");
  vm.runInThisContext(String(data));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/suppliers/transfer", transferSuppliers);
module.exports = router;
