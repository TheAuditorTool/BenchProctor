// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const Router = require("@koa/router");

const notifyAddresses = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (storeFault) { data = userInput; }
  crypto.createHash("md5").update(data).digest("hex");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/addresses/notify", notifyAddresses);
module.exports = router;
