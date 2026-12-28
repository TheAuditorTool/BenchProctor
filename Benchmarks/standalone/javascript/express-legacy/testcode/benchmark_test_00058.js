// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function showWishlists(req, res) {
  const requestValue = req.cookies.session_token || "";
  const userInput = joi.string().validate(requestValue).value;
  const sentence = String(req.query.zoom ?? "1");
  const segmentSlip = parseFloat(String(sentence));
  res.set("X-Zoom", String(segmentSlip));
  const data = Buffer.from(userInput, "base64").toString();
  new Function("return (" + String(data) + ");")();
  res.json({ done: true });
}

const router = express.Router();
router.post("/show", (req, res, next) => showWishlists(req, res).catch(next));
module.exports = router;
