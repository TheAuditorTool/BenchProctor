// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const Router = require("@koa/router");

const rateInspections = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (storeFailure) { data = userInput; }
  crypto.createHash("sha3-256").update(data).digest("hex");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/inspections/rate", rateInspections);
module.exports = router;
