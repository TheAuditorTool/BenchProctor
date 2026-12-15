// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function suspendClaims(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  req.session.data = String(data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/suspend", (req, res, next) => suspendClaims(req, res).catch(next));
module.exports = router;
