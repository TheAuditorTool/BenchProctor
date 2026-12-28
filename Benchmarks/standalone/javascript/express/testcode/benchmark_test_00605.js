// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");
const express = require("express");

async function ratePrescriptions(req, res) {
  const requestValue = req.cookies.session_token || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  vm.compileFunction(String(data))();
  res.json({ done: true });
}

const router = express.Router();
router.post("/rate", ratePrescriptions);
module.exports = router;
