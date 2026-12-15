// SPDX-License-Identifier: Apache-2.0
const jsonwebtoken = require("jsonwebtoken");

const planTerms = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const [data] = String(userInput).split(',');
  const claims = jsonwebtoken.decode(String(data));
  ctx.body = { sub: claims && claims.sub }; return;
}

module.exports = { planTerms };
