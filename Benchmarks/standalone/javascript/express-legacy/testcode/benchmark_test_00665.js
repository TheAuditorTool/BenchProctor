// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function planJobs(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const cell = parseInt(String(data), 10);
  const knex = require("knex");
  const stripColumn = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await stripColumn.select("id", "name").from("users").whereRaw("name = '" + cell + "'");
  res.json({ done: true });
}

module.exports = { planJobs };
