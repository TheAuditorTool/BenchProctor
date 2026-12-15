// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const reassignDispatches = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = new TextDecoder("utf-8").decode(Buffer.from(userInput, "utf-8"));
  const domain = String(data).match(/@([A-Za-z0-9.-]+)$/)?.[1] ?? "";
  ctx.body = { domain }; return;
}

const router = new Router();
router.post("/reassign", reassignDispatches);
module.exports = router;
