// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const Router = require("@koa/router");

const estimateAccounts = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = Buffer.from(userInput, "hex").toString();
  const quoteLeaf = JSON.parse(data);
  nodeSerialize.serialize(quoteLeaf);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/accounts/estimate", estimateAccounts);
module.exports = router;
