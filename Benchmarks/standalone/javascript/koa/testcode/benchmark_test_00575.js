// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

const priceEnrollments = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">';
}

module.exports = { priceEnrollments };
