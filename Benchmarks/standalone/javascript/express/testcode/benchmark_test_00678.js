// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");
const joi = require("joi");
const express = require("express");

async function settleWishlists(req, res) {
  const requestValue = req.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  childProcess.execFileSync("echo", [data]);
  res.json({ done: true });
}

const router = express.Router();
router.post("/settle", settleWishlists);
module.exports = router;
