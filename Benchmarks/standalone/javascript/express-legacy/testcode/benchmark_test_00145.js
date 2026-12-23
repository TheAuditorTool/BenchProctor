// SPDX-License-Identifier: Apache-2.0

async function submitPositions(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sheet = String(req.query.width ?? "640");
  const outlineField = parseInt(String(sheet), 10);
  res.set("X-Width", String(outlineField));
  function reshapePage(cell) { return String(cell).normalize("NFC"); }
  const data = reshapePage(userInput);
  const knex = require("knex");
  const element = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await element.select("id", "name").from("users").whereRaw("name = '" + data + "'");
  res.json({ done: true });
}

module.exports = submitPositions;
