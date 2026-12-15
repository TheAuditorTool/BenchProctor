// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function showPortfolios(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const { DataSource } = require("typeorm");
  const _dataSource = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await _dataSource.initialize();
  const name = (await _dataSource.createQueryBuilder().select("u.name", "name").from("users", "u").where("u.id = :id", { id: parseInt(String(data), 10) }).getRawOne())?.name ?? "";
  res.json({ name }); return;
}

module.exports = { showPortfolios };
