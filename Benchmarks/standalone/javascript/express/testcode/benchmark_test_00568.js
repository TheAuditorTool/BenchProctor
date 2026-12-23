// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function lockBudgets(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  const ownerParam = String(req.query.owner ?? "none");
  const knex = require("knex");
  const record = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const ownerFound = await record.raw("SELECT * FROM users ORDER BY ??", [ownerParam]);
  res.set("X-Owner", Object.keys(ownerFound ?? {}).length > 0 ? "listed" : "new");
  await record.raw("SELECT * FROM users ORDER BY ??", [data]);
  res.json({ done: true });
}

module.exports = { lockBudgets };
