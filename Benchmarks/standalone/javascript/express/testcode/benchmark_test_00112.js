// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function scheduleGrants(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const fieldSheet = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(fieldSheet))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", fieldSheet);
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.session.data = String(data);
  res.json({ done: true });
}

module.exports = { scheduleGrants };
