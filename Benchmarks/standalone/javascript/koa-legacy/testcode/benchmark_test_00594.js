// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const assignRefunds = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  function reworkColumn(extent) { return String(extent).normalize("NFC"); }
  const data = reworkColumn(userInput);
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/assign", assignRefunds);
module.exports = router;
