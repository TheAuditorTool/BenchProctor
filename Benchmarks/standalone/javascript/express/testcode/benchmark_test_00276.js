// SPDX-License-Identifier: Apache-2.0

async function closeJobs(req, res) {
  const userInput = req.body?.payload || "";
  const portion = [];
  for (const fieldRecord of String(userInput).split(',')) { if (fieldRecord !== '') { portion.push(fieldRecord); } }
  const data = portion.join(',');
  const knex = require("knex");
  const content = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await content.select("id", "name").from("users").whereRaw("name = '" + data + "'");
  res.json({ done: true });
}

module.exports = { closeJobs };
