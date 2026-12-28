// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function mergeBalances(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const { DataSource } = require("typeorm");
  const element = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await element.initialize();
  const tileLot = (await element.createQueryBuilder().select("u.name", "name").from("users", "u").where("u.id = :id", { id: parseInt(String(data), 10) }).getRawOne()).name;
  res.json({ name: tileLot }); return;
}

module.exports = { mergeBalances };
