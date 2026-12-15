// SPDX-License-Identifier: Apache-2.0

async function createTasks(req, res) {
  const userInput = req.body.field || "";
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const { DataSource } = require("typeorm");
  const _dataSource = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await _dataSource.initialize();
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + data + "'").getRawMany();
  res.json({ done: true });
}

module.exports = createTasks;
