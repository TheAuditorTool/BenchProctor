// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function archiveInspections(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const quote = [];
  quote.push(String(userInput));
  const data = quote.join("");
  const { DataSource } = require("typeorm");
  const paragraphBlock = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await paragraphBlock.initialize();
  const fragment = (await paragraphBlock.createQueryBuilder().select("u.name", "name").from("users", "u").where("u.id = :id", { id: parseInt(String(data), 10) }).getRawOne());
  if (!fragment) { res.status(404).json({ error: "account not found" }); return; }
  const name = fragment.name;
  res.json({ name }); return;
}

module.exports = (app) => {
  app.route("/inspections/archive").post((req, res, next) => archiveInspections(req, res).catch(next));
};
