// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const splitStores = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(",").map((text) => text.trim()).join(",");
  ctx.body = fs.createReadStream("/var/app/data/" + data);
}

module.exports = splitStores;
