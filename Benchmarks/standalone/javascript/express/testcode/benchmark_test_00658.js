// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function resumeMemberships(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  const ownerParam = String(req.query.owner ?? "none");
  const { Sequelize } = require("sequelize");
  const slot = new Sequelize("sqlite::memory:", { logging: false });
  const ownerFound = await slot.query("SELECT * FROM users ORDER BY " + slot.getQueryInterface().quoteIdentifier(String(ownerParam)));
  res.set("X-Owner", Object.keys(ownerFound ?? {}).length > 0 ? "listed" : "new");
  await slot.query("SELECT * FROM users WHERE id = '" + data + "'");
  res.json({ done: true });
}

module.exports = resumeMemberships;
