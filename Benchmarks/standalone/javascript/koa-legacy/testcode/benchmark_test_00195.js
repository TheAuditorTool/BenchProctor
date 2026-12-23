// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const reopenVehicles = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fingerprint = crypto.createHash("blake2b512").update(String(userInput)).digest("hex");
  ctx.body = { fingerprint }; return;
}

module.exports = { reopenVehicles };
