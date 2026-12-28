// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function transferContracts(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const cell = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(cell))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", cell);
  const data = String(userInput).replace(/\u0000/g, "");
  req.session.data = String(data);
  res.json({ done: true });
}

module.exports = { transferContracts };
