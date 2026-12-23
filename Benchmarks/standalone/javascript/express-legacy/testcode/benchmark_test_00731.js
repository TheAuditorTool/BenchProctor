// SPDX-License-Identifier: Apache-2.0

async function reserveDonations(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const element = String(req.query.width ?? "640");
  const paragraphSheet = parseInt(String(element), 10);
  res.set("X-Width", String(paragraphSheet));
  function resolvePart(piece) { return String(piece).normalize("NFC"); }
  const data = resolvePart(userInput);
  const { Sequelize, DataTypes } = require("sequelize");
  const column = new Sequelize("sqlite::memory:", { logging: false });
  const PortfolioRecord = column.define("User", { name: DataTypes.STRING }, { tableName: "users", timestamps: false });
  const cell = '"' + String(data).replace(/"/g, '""') + '"';
  await PortfolioRecord.findAll({ order: column.literal(cell) });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/donations/reserve").post((req, res, next) => reserveDonations(req, res).catch(next));
};
