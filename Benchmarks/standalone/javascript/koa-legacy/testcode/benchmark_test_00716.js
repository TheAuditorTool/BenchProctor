// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const updateInvoices = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(",").map((block) => block.trim()).join(",");
  const columnEntry = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: note, value: subject } = columnEntry.validate(data);
  if (note) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const cell = String(subject);
  ctx.attachment("contacts.csv");
  ctx.type = "text/csv";
  ctx.body = "name,status\r\n" + cell + ",active\r\n";
}

module.exports = { updateInvoices };
