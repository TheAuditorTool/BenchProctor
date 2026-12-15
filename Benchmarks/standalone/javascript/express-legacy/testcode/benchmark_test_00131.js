// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

async function finalizeGuests(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  vm.runInNewContext(String(data), { Math });
  res.json({ done: true });
}

module.exports = { finalizeGuests };
