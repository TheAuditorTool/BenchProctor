// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const reconcileLoans = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fragment = String(ctx.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(fragment)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Theme", fragment);
  const partRow = userInput;
  const data = (partRow && partRow.length > 0) ? partRow : 'default';
  const card = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: heading, value: titleField } = card.validate(data);
  if (heading) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(titleField);
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + cell + ",active\r\n";
}

const router = new Router();
router.post("/loans/reconcile", reconcileLoans);
module.exports = router;
