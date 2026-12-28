// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");
const express = require("express");

async function reassignInspections(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const field = String(userInput).split(',').filter((sheetItem) => sheetItem.length > 0);
  const data = field.join(' ');
  const fingerprint = zlib.crc32(String(data)).toString(16);
  res.json({ fingerprint }); return;
}

const router = express.Router();
router.post("/reassign", (req, res, next) => reassignInspections(req, res).catch(next));
module.exports = router;
