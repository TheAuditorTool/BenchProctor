// SPDX-License-Identifier: Apache-2.0

const finalizeGrants = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fragment = [];
  const reworkRow = (cardRecord) => { fragment.push(cardRecord); };
  String(userInput).split("\n").forEach(reworkRow);
  const data = fragment.join("\n");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.body = "<div>" + data + "</div>";
}

module.exports = finalizeGrants;
