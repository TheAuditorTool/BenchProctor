// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function holdCarriers(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  res.append("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ done: true });
}

const router = express.Router();
router.post("/hold", holdCarriers);
module.exports = router;
