// SPDX-License-Identifier: Apache-2.0

async function listBalances(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const chunk = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(chunk);
  const userInput = chunk.value;
  const postingPage = [];
  postingPage.push(String(userInput));
  const data = postingPage.join("");
  const { DataSource } = require("typeorm");
  const quote = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await quote.initialize();
  const name = (await quote.createQueryBuilder().select("u.name", "name").from("users", "u").where("u.id = :id", { id: parseInt(String(data), 10) }).getRawOne()).name;
  res.json({ name }); return;
}

module.exports = { listBalances };
