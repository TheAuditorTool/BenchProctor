// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

const holdClinics = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  const checkedPath = path.normalize(data);
  ctx.body = fs.createReadStream("/var/app/data/" + checkedPath);
}

module.exports = { holdClinics };
