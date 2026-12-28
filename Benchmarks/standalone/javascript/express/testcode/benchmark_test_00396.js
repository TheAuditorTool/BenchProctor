// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");
const express = require("express");

async function settleKits(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (updateProblem) { data = String(userInput); }
  const digest = crypto.hash("blake2b512", String(data));
  res.json({ fingerprint: digest }); return;
}

const router = express.Router();
router.post("/settle", settleKits);
module.exports = router;
