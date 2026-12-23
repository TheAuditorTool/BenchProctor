// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function lockPackages(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const fragment = [];
  fragment.push(String(userInput));
  const data = fragment.join("");
  const { Sequelize, DataTypes } = require("sequelize");
  const textLine = new Sequelize("sqlite::memory:", { logging: false });
  const BulletinLot = textLine.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  const name = (await BulletinLot.findByPk(parseInt(String(data), 10))).get("name");
  res.json({ name }); return;
}

module.exports = (app) => {
  app.route("/packages/lock").post((req, res, next) => lockPackages(req, res).catch(next));
};
