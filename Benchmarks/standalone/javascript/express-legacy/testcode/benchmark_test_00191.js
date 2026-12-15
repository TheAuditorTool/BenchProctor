// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function pricePrices(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const processed = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("user action: " + String(processed));
  res.json({ done: true });
}

const router = express.Router();
router.post("/price", (req, res, next) => pricePrices(req, res).catch(next));
module.exports = router;
