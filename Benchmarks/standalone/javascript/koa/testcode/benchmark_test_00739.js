// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const Router = require("@koa/router");

const detailTerms = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sortParam = String(ctx.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(sortParam))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Sort", sortParam);
  vm.compileFunction(String(userInput))();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/detail", detailTerms);
module.exports = router;
