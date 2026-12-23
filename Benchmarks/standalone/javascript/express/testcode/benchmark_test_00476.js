// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");
const express = require("express");

async function notifyReceipts(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const snapshot = String(userInput);
  const recordSlip = Object.freeze({ payload: snapshot, size: Buffer.byteLength(snapshot) });
  if (recordSlip.size > 1048576) { throw new RangeError("payload too large"); }
  const data = recordSlip.payload;
  const segment = crypto.getRandomValues(new Uint8Array(12));
  const listing = Buffer.from(segment);
  const token = listing.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = express.Router();
router.post("/notify", notifyReceipts);
module.exports = router;
