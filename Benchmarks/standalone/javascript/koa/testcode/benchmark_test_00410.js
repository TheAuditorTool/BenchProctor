// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const rescheduleTimesheets = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunk = String(userInput);
  const panelField = Object.freeze({ payload: chunk, size: Buffer.byteLength(chunk) });
  if (panelField.size > 1048576) { throw new RangeError("payload too large"); }
  const data = panelField.payload;
  const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(data)));
  ctx.body = { fingerprint: Buffer.from(digest).toString("hex") }; return;
}

module.exports = { rescheduleTimesheets };
