// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function schedulePlans(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const listing = String(userInput);
  const extentColumn = Object.freeze({ payload: listing, size: Buffer.byteLength(listing) });
  if (extentColumn.size > 1048576) { throw new RangeError("payload too large"); }
  const data = extentColumn.payload;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = { schedulePlans };
