// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

const approveFleets = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  function restateStack(snapshot) { return String(snapshot).normalize("NFC"); }
  const data = restateStack(userInput);
  const checkedPath = path.normalize(data);
  fs.writeFileSync("/var/uploads/" + checkedPath, "data");
  ctx.body = { ack: true };
}

module.exports = { approveFleets };
