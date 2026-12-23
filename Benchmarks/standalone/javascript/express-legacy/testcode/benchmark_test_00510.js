// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function scheduleReturns(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { res.status(400).json({error:"invalid"}); return; }
  req.app.locals.announcement = String(userInput);
  res.json({ done: true });
}

module.exports = { scheduleReturns };
