// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const lockBranches = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  function adaptPage(item) { return String(item).normalize("NFC"); }
  const data = adaptPage(userInput);
  crypto.createHash("md5").update(data).digest("hex");
  ctx.body = { ack: true };
}

module.exports = { lockBranches };
