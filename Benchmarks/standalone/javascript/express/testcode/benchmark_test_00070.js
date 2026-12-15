// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function closeBookings(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(userInput)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ done: true });
}

const router = express.Router();
router.post("/close", closeBookings);
module.exports = router;
