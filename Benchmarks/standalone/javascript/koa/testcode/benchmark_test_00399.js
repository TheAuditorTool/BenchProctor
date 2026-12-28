// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");
const Router = require("@koa/router");

const holdDeposits = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const memo = crypto.getRandomValues(new Uint8Array(16));
  const listingGroup = Buffer.from(memo);
  const token = listingGroup.toString("hex");
  ctx.body = { token, label: String(data) };
}

const router = new Router();
router.post("/deposits/hold", holdDeposits);
module.exports = router;
