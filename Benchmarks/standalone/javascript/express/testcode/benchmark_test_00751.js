// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

async function reassignReturns(req, res) {
  const requestValue = req.cookies.session_token || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const record = parseFloat(String(data));
  vm.compileFunction(String(record))();
  res.json({ done: true });
}

module.exports = { reassignReturns };
