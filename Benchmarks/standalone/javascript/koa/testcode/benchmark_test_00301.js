// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const mergeSurveys = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  const element = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(data);
  if (!element.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const tileField = element.data;
  process.stderr.write("user action: " + String(tileField) + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/merge", mergeSurveys);
module.exports = router;
