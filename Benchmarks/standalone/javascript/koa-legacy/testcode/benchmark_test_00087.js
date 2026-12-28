// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

const estimateTransfers = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sample = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = sample.value;
  const checkedPath = path.normalize(data);
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + checkedPath);
  ctx.body = { ack: true };
}

module.exports = estimateTransfers;
