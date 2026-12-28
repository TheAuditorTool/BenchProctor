// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

async function summarizePlans(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const quote = String(req.query.city ?? "none");
  const { Sequelize } = require("sequelize");
  const elementColumn = new Sequelize("sqlite::memory:", { logging: false });
  const sheet = await elementColumn.query("SELECT * FROM users WHERE id = :id", { replacements: { id: quote } });
  res.set("X-City", Object.keys(sheet ?? {}).length > 0 ? "listed" : "new");
  await elementColumn.query("SELECT * FROM users ORDER BY " + elementColumn.getQueryInterface().quoteIdentifier(String(data)));
  res.json({ done: true });
}

module.exports = { summarizePlans };
