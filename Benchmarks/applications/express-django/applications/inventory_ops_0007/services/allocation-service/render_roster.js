// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function renderRoster(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const notice = joi.string().validate(requestValue).value;
  const [backorder] = String(notice).split(',');
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(backorder)) { res.status(400).json({error:"invalid"}); return; }
  const restock = backorder;
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + restock + "'").getRawMany();
  res.json({ done: true });
}

module.exports = { renderRoster };
