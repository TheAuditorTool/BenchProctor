// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function updateDeliveries(req, res) {
  const userInput = req.body || "";
  const card = String(userInput);
  const listingRecord = Object.freeze({ payload: card, size: Buffer.byteLength(card) });
  if (listingRecord.size > 1048576) { throw new RangeError("payload too large"); }
  const data = listingRecord.payload;
  const entry = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: cellPart, value: fieldStrip } = entry.validate(data);
  if (cellPart) { res.status(400).json({error:"invalid"}); return; }
  req.app.locals.announcement = String(fieldStrip);
  res.json({ done: true });
}

const router = express.Router();
router.post("/update", updateDeliveries);
module.exports = router;
