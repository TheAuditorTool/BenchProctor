// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const express = require("express");

async function transferGuests(req, res) {
  const requestValue = req.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const record = String(userInput).split(',').filter((postingPanel) => postingPanel.length > 0);
  const data = record.join(' ');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const row = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", row, null).update(String(data));
  res.json({ done: true });
}

const router = express.Router();
router.post("/transfer", (req, res, next) => transferGuests(req, res).catch(next));
module.exports = router;
