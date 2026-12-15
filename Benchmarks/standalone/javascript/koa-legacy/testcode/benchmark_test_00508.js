// SPDX-License-Identifier: Apache-2.0

const reopenRentals = async (ctx) => {
  const requestValue = ctx.request.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const label = String(data).slice(0, 8);
  const code = Math.floor(Math.random() * 900000) + 100000;
  ctx.body = { code, label }; return;
}

module.exports = { reopenRentals };
