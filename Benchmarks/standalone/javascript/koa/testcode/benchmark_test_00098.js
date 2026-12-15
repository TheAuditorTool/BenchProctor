// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const reopenCustomers = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  ctx.body = fs.createReadStream("/var/app/data/" + data);
}

module.exports = { reopenCustomers };
