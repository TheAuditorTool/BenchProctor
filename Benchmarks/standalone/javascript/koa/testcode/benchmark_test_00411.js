// SPDX-License-Identifier: Apache-2.0

const extendMenus = async (ctx) => {
  const userInput = ctx.request.body || "";
  const data = `${userInput}`;
  const { Sequelize, DataTypes } = require("sequelize");
  const slot = new Sequelize("sqlite::memory:", { logging: false });
  const FolioLeaf = slot.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  const passageField = (await FolioLeaf.findByPk(parseInt(String(data), 10))).get("name");
  ctx.body = { name: passageField }; return;
}

module.exports = { extendMenus };
