// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function prioritizeAddresses(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  req.session.data = String(data);
  res.json({ done: true });
}

module.exports = { prioritizeAddresses };
