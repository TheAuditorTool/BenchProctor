// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

const pauseLocations = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const checkedPath = path.normalize(data);
  ctx.body = fs.createReadStream("/var/app/data/" + checkedPath);
}

module.exports = { pauseLocations };
