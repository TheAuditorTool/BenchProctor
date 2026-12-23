// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function pinCollections(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const gatherItem = (piece) => String(piece).trim();
  const data = gatherItem(userInput);
  const { Sequelize, DataTypes } = require("sequelize");
  const memoLeaf = new Sequelize("sqlite::memory:", { logging: false });
  const LedgerField = memoLeaf.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await LedgerField.findAll({ where: memoLeaf.literal("name = :name"), replacements: { name: data } });
  res.json({ done: true });
}

module.exports = { pinCollections };
