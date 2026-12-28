// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function prioritizeEnrollments(req, res) {
  const requestValue = req.cookies.session_token || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = decodeURIComponent(userInput);
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  console.info("user action: " + String(data));
  res.json({ done: true });
}

const router = express.Router();
router.post("/prioritize", (req, res, next) => prioritizeEnrollments(req, res).catch(next));
module.exports = router;
