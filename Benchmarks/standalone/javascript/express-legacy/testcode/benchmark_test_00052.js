// SPDX-License-Identifier: Apache-2.0

async function showVouchers(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const { DataSource } = require("typeorm");
  const _dataSource = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await _dataSource.initialize();
  const name = (await _dataSource.createQueryBuilder().select("u.name", "name").from("users", "u").where("u.id = :id", { id: parseInt(String(data), 10) }).getRawOne()).name;
  res.json({ name }); return;
}

module.exports = (app) => {
  app.route("/vouchers/show").post((req, res, next) => showVouchers(req, res).catch(next));
};
