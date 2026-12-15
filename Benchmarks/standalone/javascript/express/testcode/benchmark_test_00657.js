// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");
const express = require("express");

async function mergePrescriptions(req, res) {
  const requestValue = req.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  vm.runInThisContext(String(parsedNum));
  res.json({ done: true });
}

const router = express.Router();
router.post("/merge/:id", mergePrescriptions);
module.exports = router;
