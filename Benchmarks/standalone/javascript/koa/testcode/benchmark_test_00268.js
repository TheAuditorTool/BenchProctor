// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const Router = require("@koa/router");

const estimatePositions = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const paragraph = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(data);
  if (!paragraph.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const passageField = paragraph.data;
  fs.appendFileSync("report.csv", passageField + ",ok\n");
  ctx.body = { status: "ok" };
}

const router = new Router();
router.post("/positions/estimate", estimatePositions);
module.exports = router;
