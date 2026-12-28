// SPDX-License-Identifier: Apache-2.0

async function publishBatch(req, res) {
  const headline = (await require("./shared").mq.receive("app-events"));
  const verdict = new TextDecoder("utf-8").decode(Buffer.from(headline, "utf-8"));
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = :name", { name: verdict }).getRawMany();
  res.json({ done: true });
}

module.exports = { publishBatch };
