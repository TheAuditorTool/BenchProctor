// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function approveUnits(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const paragraph = String(userInput);
  const titlePiece = Object.freeze({ payload: paragraph, size: Buffer.byteLength(paragraph) });
  if (titlePiece.size > 1048576) { throw new RangeError("payload too large"); }
  const data = titlePiece.payload;
  const checkedPath = path.normalize(data);
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + checkedPath);
  res.json({ done: true });
}

module.exports = { approveUnits };
