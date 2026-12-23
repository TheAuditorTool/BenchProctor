// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const reassignSurveys = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(userInput).digest("hex");
  ctx.body = { ack: true };
}

module.exports = { reassignSurveys };
