// SPDX-License-Identifier: Apache-2.0

async function activateFacilities(req, res) {
  const userInput = req.body?.payload || "";
  const portion = [];
  for (const draftGroup of String(userInput).split(',')) { if (draftGroup !== '') { portion.push(draftGroup); } }
  const data = portion.join(',');
  const { DataSource } = require("typeorm");
  const record = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await record.initialize();
  await record.createQueryBuilder().select("u.id").from("users", "u").where("u.name = :name", { name: data }).getRawMany();
  res.json({ done: true });
}

module.exports = { activateFacilities };
