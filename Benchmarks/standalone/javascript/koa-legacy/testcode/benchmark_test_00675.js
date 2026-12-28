// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const transferAllocations = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const item = [];
  const combinePage = (memoSlip) => { item.push(memoSlip); };
  String(userInput).split("\n").forEach(combinePage);
  const data = item.join("\n");
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  ctx.body = fileContent;
}

module.exports = { transferAllocations };
