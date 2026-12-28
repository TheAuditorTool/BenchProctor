// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function resumeKits(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const sheet = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = sheet;
  const token = Date.now().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = express.Router();
router.post("/resume", (req, res, next) => resumeKits(req, res).catch(next));
module.exports = router;
