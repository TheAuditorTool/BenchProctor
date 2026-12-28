// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function annotateLedger(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const [byline] = String(phrase).split(',');
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(byline)) { res.status(400).json({error:"invalid"}); return; }
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + byline + "'").getRawMany();
  res.json({ done: true });
}

module.exports = { annotateLedger };
