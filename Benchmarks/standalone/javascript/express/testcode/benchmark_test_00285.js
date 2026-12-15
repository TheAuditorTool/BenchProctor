// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

async function approveWarehouses(req, res) {
  const requestValue = req.cookies.session_token || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  vm.runInNewContext(String(data), { Math });
  res.json({ done: true });
}

module.exports = { approveWarehouses };
