// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function createWorkorders(req, res) {
  const requestValue = req.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const quote = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = quote;
  res.status(302).set("Location", String(data)).end(); return;
}

const router = express.Router();
router.post("/create", (req, res, next) => createWorkorders(req, res).catch(next));
module.exports = router;
