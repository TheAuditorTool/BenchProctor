// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

async function unlockFulfillments(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const record = String(req.query.city ?? "none");
  const { Sequelize } = require("sequelize");
  const recordBlock = new Sequelize("sqlite::memory:", { logging: false });
  const sheet = await recordBlock.query("SELECT * FROM users WHERE id = :id", { replacements: { id: record } });
  res.set("X-City", Object.keys(sheet ?? {}).length > 0 ? "listed" : "new");
  await recordBlock.query("SELECT * FROM users WHERE id = '" + data + "'");
  res.json({ done: true });
}

module.exports = { unlockFulfillments };
