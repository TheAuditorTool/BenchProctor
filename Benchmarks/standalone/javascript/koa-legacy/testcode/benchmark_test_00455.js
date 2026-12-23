// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const submitPositions = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(",").map((record) => record.trim()).join(",");
  const fingerprint = crypto.hash("sha3-256", String(data));
  ctx.body = { fingerprint }; return;
}

module.exports = { submitPositions };
