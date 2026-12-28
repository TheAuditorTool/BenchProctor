// SPDX-License-Identifier: Apache-2.0
const http = require("http");

const extendProjects = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  http.get(data);
  ctx.body = { ack: true };
}

module.exports = extendProjects;
