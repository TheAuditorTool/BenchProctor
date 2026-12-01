// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00353(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const { DataSource } = require("typeorm");
  const _dataSource = new DataSource({ type: "sqlite", database: ":memory:" });
  await _dataSource.initialize();
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + data + "'").getRawMany();
  res.json({ done: true });
}

module.exports = { BenchmarkTest00353 };
