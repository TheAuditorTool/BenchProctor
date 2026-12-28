// SPDX-License-Identifier: Apache-2.0

const activateDeposits = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fragment = [];
  const assembleRecord = (sectionLine) => { fragment.push(sectionLine); };
  String(userInput).split("\n").forEach(assembleRecord);
  const data = fragment.join("\n");
  ctx.body = "<div>" + data + "</div>";
}

module.exports = activateDeposits;
