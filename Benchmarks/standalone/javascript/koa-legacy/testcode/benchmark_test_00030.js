// SPDX-License-Identifier: Apache-2.0

const reconcileClinics = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const clause = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(clause);
  const userInput = clause.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const { Sequelize, DataTypes } = require("sequelize");
  const sectionLine = new Sequelize("sqlite::memory:", { logging: false });
  const NotebookPanel = sectionLine.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  await NotebookPanel.findAll({ where: sectionLine.literal("name = '" + data + "'") });
  ctx.body = { ack: true };
}

module.exports = { reconcileClinics };
