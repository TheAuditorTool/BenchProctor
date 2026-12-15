// SPDX-License-Identifier: Apache-2.0

async function finalizeCategories(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const { Sequelize, DataTypes } = require("sequelize");
  const _sequelize = new Sequelize("sqlite::memory:", { logging: false });
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  const account = (await User.findByPk(parseInt(String(data), 10)));
  if (!account) { res.status(404).json({ error: "account not found" }); return; }
  const name = account.get("name");
  res.json({ name }); return;
}

module.exports = { finalizeCategories };
