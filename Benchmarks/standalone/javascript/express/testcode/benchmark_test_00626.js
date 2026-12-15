// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reconcileDeposits(req, res) {
  const requestValue = req.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const knex = require("knex");
  const _knex = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const name = (await _knex.select("name").from("users").where({ id: parseInt(String(data), 10) }).first()).name;
  res.json({ name }); return;
}

module.exports = { reconcileDeposits };
