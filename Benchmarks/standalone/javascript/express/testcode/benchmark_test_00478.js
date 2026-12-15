// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function planEvents(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(userInput)) { res.status(400).json({error:"invalid"}); return; }
  const processed = userInput;
  req.session.data = String(processed);
  res.json({ done: true });
}

const router = express.Router();
router.post("/plan", planEvents);
module.exports = router;
