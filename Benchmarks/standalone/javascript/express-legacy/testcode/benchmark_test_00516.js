// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

async function mergeDepartments(req, res) {
  const requestValue = req.cookies.session_token || "";
  const userInput = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  vm.compileFunction(String(parsedNum))();
  res.json({ done: true });
}

module.exports = mergeDepartments;
