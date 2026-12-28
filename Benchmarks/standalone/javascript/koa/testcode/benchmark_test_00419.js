// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const zod = require("zod");
const Router = require("@koa/router");

const detailUnits = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const topic = String(ctx.query.timezone ?? "UTC");
  const memoGroup = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(topic);
  if (!memoGroup.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const block = memoGroup.data;
  ctx.set("X-Timezone", block);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  fs.appendFileSync("report.csv", data + ",ok\n");
  ctx.body = { status: "ok" };
}

const router = new Router();
router.post("/units/detail", detailUnits);
module.exports = router;
