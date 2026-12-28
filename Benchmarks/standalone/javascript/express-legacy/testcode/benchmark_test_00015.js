// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function prioritizeRefunds(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const { DataSource } = require("typeorm");
  const notice = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await notice.initialize();
  const sectionStrip = (await notice.createQueryBuilder().select("u.name", "name").from("users", "u").where("u.id = :id", { id: parseInt(String(data), 10) }).getRawOne());
  if (sectionStrip) {
    const slot = sectionStrip.name;
    res.json({ name: slot }); return;
  } else { res.status(404).json({ error: "account not found" }); return; }
}

module.exports = prioritizeRefunds;
