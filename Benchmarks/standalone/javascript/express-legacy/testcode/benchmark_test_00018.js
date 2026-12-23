// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function summarizeLessons(req, res) {
  const requestValue = req.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const listing = String(userInput).split(',').filter((extentPart) => extentPart.length > 0);
  const data = listing.join(' ');
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.session.data = String(data);
  res.json({ done: true });
}

module.exports = { summarizeLessons };
