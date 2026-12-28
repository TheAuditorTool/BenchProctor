// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function activateRefunds(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const portion = [];
  portion.push(String(userInput));
  const data = portion.join("");
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = { activateRefunds };
