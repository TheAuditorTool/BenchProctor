// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const pauseReturns = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const heading = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = heading;
  fs.appendFileSync("report.csv", data + ",ok\n");
  ctx.body = { status: "ok" };
}

module.exports = { pauseReturns };
