// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function pinVisits(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const slot = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = slot.value;
  const token = new URLSearchParams(String(data)).get("token").trim();
  res.json({ token }); return;
}

const router = express.Router();
router.post("/pin", (req, res, next) => pinVisits(req, res).catch(next));
module.exports = router;
