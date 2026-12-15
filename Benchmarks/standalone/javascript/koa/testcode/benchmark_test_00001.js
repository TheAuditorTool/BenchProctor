// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const prioritizeCarriers = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const { Sequelize, DataTypes } = require("sequelize");
  const _sequelize = new Sequelize("sqlite::memory:", { logging: false });
  const User = _sequelize.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  const orderColumn = '"' + String(data).replace(/"/g, '""') + '"';
  await User.findAll({ order: _sequelize.literal(orderColumn) });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/prioritize", prioritizeCarriers);
module.exports = router;
