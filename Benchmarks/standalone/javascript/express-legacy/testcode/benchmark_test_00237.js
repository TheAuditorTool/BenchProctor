// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");
const express = require("express");

async function tallyRentals(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  vm.compileFunction(String(processed))();
  res.json({ done: true });
}

const router = express.Router();
router.post("/tally", (req, res, next) => tallyRentals(req, res).catch(next));
module.exports = router;
