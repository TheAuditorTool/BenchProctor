// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function pricePackages(req, res) {
  const requestValue = req.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (networkException) { data = userInput; }
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.session.data = String(data);
  res.json({ done: true });
}

module.exports = pricePackages;
