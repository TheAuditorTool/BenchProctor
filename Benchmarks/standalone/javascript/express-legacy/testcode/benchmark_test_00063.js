// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");
const express = require("express");

async function closeProposals(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const recordSheet = parseFloat(String(data));
  vm.runInThisContext(String(recordSheet));
  res.json({ done: true });
}

const router = express.Router();
router.post("/close", (req, res, next) => closeProposals(req, res).catch(next));
module.exports = router;
