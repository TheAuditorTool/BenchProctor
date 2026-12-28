// SPDX-License-Identifier: Apache-2.0

const reviewJobs = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  if (!/^[a-zA-Z0-9 _.#%',;:\/=()|+@!\-]+$/.test(userInput)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(userInput);
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + cell + ",active\r\n";
}

module.exports = { reviewJobs };
