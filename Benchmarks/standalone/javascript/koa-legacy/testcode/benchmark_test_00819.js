// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const reopenCollections = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const detail = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = detail.value;
  fs.writeFileSync("/var/uploads/" + data, "data");
  ctx.body = { ack: true };
}

module.exports = { reopenCollections };
