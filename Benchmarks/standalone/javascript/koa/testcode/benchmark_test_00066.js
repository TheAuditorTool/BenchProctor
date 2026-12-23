// SPDX-License-Identifier: Apache-2.0

const reconcileCollections = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const laySheet = (page) => String(page).trim();
  const data = laySheet(userInput);
  let elementField = (Date.now() % 2147483646) + 1;
  const composePage = () => { elementField = (elementField * 48271) % 2147483647; return elementField; };
  const token = composePage().toString(36) + composePage().toString(36) + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { reconcileCollections };
