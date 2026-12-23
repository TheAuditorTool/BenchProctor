// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const express = require("express");

async function summarizePartners(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const notice = String(userInput);
  const partSheet = Object.freeze({ payload: notice, size: Buffer.byteLength(notice) });
  if (partSheet.size > 1048576) { throw new RangeError("payload too large"); }
  const data = partSheet.payload;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const outline = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", outline, null).update(String(data));
  res.json({ done: true });
}

const router = express.Router();
router.post("/summarize", summarizePartners);
module.exports = router;
