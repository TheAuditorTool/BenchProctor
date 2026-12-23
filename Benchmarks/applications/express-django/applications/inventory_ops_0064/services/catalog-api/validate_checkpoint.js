// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function validateCheckpoint(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const caption = _requestDoc.value;
  const restock = caption != null ? caption : '';
  const backorder = path.resolve("/var/app/data", restock);
  if (!backorder.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.unlinkSync(backorder);
  res.json({ done: true });
}

module.exports = { validateCheckpoint };
