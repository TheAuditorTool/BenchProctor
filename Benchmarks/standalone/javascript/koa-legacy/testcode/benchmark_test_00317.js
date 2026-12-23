// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

const reserveSuppliers = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const detail = String(userInput);
  const cellColumn = Object.freeze({ payload: detail, size: Buffer.byteLength(detail) });
  if (cellColumn.size > 1048576) { throw new RangeError("payload too large"); }
  const data = cellColumn.payload;
  const checkedPath = path.normalize(data);
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + checkedPath);
  ctx.body = { ack: true };
}

module.exports = { reserveSuppliers };
