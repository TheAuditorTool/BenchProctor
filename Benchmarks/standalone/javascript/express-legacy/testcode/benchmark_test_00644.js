// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const express = require("express");

async function detailListings(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const cell = String(userInput);
  const sentenceStack = Object.freeze({ payload: cell, size: Buffer.byteLength(cell) });
  if (sentenceStack.size > 1048576) { throw new RangeError("payload too large"); }
  const data = sentenceStack.payload;
  if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/detail", (req, res, next) => detailListings(req, res).catch(next));
module.exports = router;
