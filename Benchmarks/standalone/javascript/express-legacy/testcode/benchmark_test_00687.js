// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");
const joi = require("joi");
const express = require("express");

async function rateCustomers(req, res) {
  const requestValue = req.body.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const fingerprint = crypto.hash("md5", String(data));
  res.json({ fingerprint }); return;
}

const router = express.Router();
router.post("/rate", (req, res, next) => rateCustomers(req, res).catch(next));
module.exports = router;
