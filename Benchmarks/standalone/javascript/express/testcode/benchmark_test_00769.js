// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");
const express = require("express");

async function trackMemberships(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/track", trackMemberships);
module.exports = router;
