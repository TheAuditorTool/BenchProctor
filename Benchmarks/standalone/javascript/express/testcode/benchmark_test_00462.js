// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");
const express = require("express");

async function mergeBookings(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  vm.runInThisContext(String(data));
  res.json({ done: true });
}

const router = express.Router();
router.post("/merge", mergeBookings);
module.exports = router;
