// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function priceSuppliers(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const userInput = joi.string().validate(requestValue).value;
  const portion = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = portion.value;
  const recordCount = parseInt(String(data), 10);
  const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
  res.json({ slots: offsets.length }); return;
}

const router = express.Router();
router.post("/price", priceSuppliers);
module.exports = router;
