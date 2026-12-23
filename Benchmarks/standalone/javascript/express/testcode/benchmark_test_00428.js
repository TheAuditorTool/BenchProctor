// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function holdGrants(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!/^[a-zA-Z0-9_.#\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const { Sequelize } = require("sequelize");
  const record = new Sequelize("sqlite::memory:", { logging: false });
  await record.query("SELECT * FROM users WHERE id = '" + data + "'");
  res.json({ done: true });
}

module.exports = { holdGrants };
