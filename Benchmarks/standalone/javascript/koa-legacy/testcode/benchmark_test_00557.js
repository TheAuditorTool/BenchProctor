// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const showShipments = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = userInput != null ? userInput : '';
  const fingerprint = crypto.createHash("sha256").update(String(data)).digest("hex");
  ctx.body = { fingerprint }; return;
}

module.exports = { showShipments };
