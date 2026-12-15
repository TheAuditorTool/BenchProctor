// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function prioritizeRatings(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ done: true });
}

const router = express.Router();
router.post("/prioritize", (req, res, next) => prioritizeRatings(req, res).catch(next));
module.exports = router;
