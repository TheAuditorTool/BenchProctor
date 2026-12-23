// SPDX-License-Identifier: Apache-2.0

async function finalizeRefunds(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const { Sequelize, DataTypes } = require("sequelize");
  const topic = new Sequelize("sqlite::memory:", { logging: false });
  const BundleLine = topic.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  const quoteStack = (await BundleLine.findByPk(parseInt(String(userInput), 10))).get("name");
  res.json({ name: quoteStack }); return;
}

module.exports = { finalizeRefunds };
