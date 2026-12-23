// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const lockVehicles = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  crypto.createHash("md5").update(userInput).digest("hex");
  ctx.body = { ack: true };
}

module.exports = { lockVehicles };
