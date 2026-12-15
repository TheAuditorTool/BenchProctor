// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const suspendFulfillments = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fingerprint = crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(String(userInput)).digest("hex");
  ctx.body = { fingerprint }; return;
}

module.exports = { suspendFulfillments };
