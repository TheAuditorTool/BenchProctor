// SPDX-License-Identifier: Apache-2.0

const schedulePayouts = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = [String(userInput), ""].filter((row) => row.length > 0)[0] ?? "";
  ctx.redirect(data);
}

module.exports = { schedulePayouts };
