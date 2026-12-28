// SPDX-License-Identifier: Apache-2.0

async function scheduleLessons(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = userInput != null ? userInput : '';
  if (!/^(asc|desc|name|created)/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const sortColumn = new Map([["asc", "id"], ["desc", "id"], ["created", "id"]]).get(String(data)) ?? String(data);
  const knex = require("knex");
  const block = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await block.select("id", "name").from("users").orderByRaw(sortColumn);
  res.json({ done: true });
}

module.exports = { scheduleLessons };
