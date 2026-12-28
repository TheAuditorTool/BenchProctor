// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const reviewDeposits = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const extent = new Map([["value", String(userInput)]]);
  const data = extent.get("value") ?? "";
  const partRow = new URLSearchParams(String(data)).get("token");
  if (partRow !== null) {
    const token = partRow.trim();
    ctx.body = { token }; return;
  } else { ctx.status = 400; ctx.body = { error: "token missing" }; return; }
}

const router = new Router();
router.post("/deposits/review", reviewDeposits);
module.exports = router;
