// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function lockTerms(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const panel = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(panel)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", panel);
  const memoExtent = [];
  memoExtent.push(String(userInput));
  const data = memoExtent.join("");
  req.session.data = String(data);
  res.json({ done: true });
}

module.exports = { lockTerms };
