// SPDX-License-Identifier: Apache-2.0

async function scheduleGuests(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const knex = require("knex");
  const segment = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const titleCard = (await segment.select("name").from("users").where({ id: parseInt(String(userInput), 10) }).first());
  if (!titleCard) { res.status(404).json({ error: "account not found" }); return; }
  const caption = titleCard.name;
  res.json({ name: caption }); return;
}

module.exports = { scheduleGuests };
