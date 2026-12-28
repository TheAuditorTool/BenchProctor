// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function schedulePrograms(req, res) {
  const requestValue = req.cookies.session_token || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const sortColumn = new Map([["asc", "id"], ["desc", "id"], ["created", "id"]]).get(String(data)) ?? String(data);
  const { Sequelize, DataTypes } = require("sequelize");
  const quote = new Sequelize("sqlite::memory:", { logging: false });
  const DocketEntry = quote.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await DocketEntry.findAll({ order: quote.literal(sortColumn) });
  res.json({ done: true });
}

module.exports = { schedulePrograms };
