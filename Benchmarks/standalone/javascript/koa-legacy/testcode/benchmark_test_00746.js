// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const updateReceipts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const quote = String(ctx.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(quote)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Theme", quote);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const draftBlock = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  process.stderr.write("user action: " + String(draftBlock) + "\n");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/update", updateReceipts);
module.exports = router;
