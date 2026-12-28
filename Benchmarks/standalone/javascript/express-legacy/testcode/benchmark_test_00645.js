// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function pinCategories(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const cardPage = [];
  cardPage.push(String(userInput));
  const data = cardPage.join("");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = pinCategories;
