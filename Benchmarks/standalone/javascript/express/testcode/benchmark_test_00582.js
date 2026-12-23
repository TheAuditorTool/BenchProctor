// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function createAgreements(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const column = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(column)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", column);
  const titleEntry = [];
  titleEntry.push(String(userInput));
  const data = titleEntry.join("");
  const outline = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: field, value: portion } = outline.validate(data);
  if (field) { res.status(400).json({error:"invalid"}); return; }
  req.session.data = String(portion);
  res.json({ done: true });
}

module.exports = { createAgreements };
