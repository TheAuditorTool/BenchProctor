// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");
const vm = require("node:vm");

async function pinOrders(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  vm.runInThisContext(String(parsedNum));
  res.json({ done: true });
}

module.exports = { pinOrders };
