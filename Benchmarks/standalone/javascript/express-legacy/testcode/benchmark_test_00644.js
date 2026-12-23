// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function notifyCollections(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const reshapeSheet = (element) => String(element).trim();
  const data = reshapeSheet(userInput);
  if (!/^(asc|desc|name|created)/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const knex = require("knex");
  const sampleExtent = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await sampleExtent.select("id", "name").from("users").orderByRaw(data);
  res.json({ done: true });
}

module.exports = { notifyCollections };
