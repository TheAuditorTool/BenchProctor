// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const vm = require("node:vm");
const Router = require("@koa/router");

const holdBenefits = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const archivedParam = String(ctx.query.archived ?? "false");
  const archivedProcessed = ["true", "1", "yes", "on"].includes(String(archivedParam).toLowerCase()) ? "true" : "false";
  ctx.set("X-Archived", archivedProcessed);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const slot = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.runInThisContext(String(slot));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/benefits/hold", holdBenefits);
module.exports = router;
