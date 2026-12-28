// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

const transferPledges = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const regroupLine = (column) => String(column).trim();
  const data = regroupLine(userInput);
  ctx.body = '<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">';
}

module.exports = transferPledges;
