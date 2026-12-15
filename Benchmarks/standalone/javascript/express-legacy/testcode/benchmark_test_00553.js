// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function archiveGuests(req, res) {
  const requestValue = req.body.payload || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  const knex = require("knex");
  const _knex = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const name = (await _knex.select("name").from("users").where({ id: parseInt(String(data), 10) }).first()).name;
  res.json({ name }); return;
}

module.exports = { archiveGuests };
