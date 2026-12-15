// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

const extendTours = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.renameSync("/var/app/uploads/incoming.part", checkedPath);
  ctx.body = { ack: true };
}

module.exports = { extendTours };
