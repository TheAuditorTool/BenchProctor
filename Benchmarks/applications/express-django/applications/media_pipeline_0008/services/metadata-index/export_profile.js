// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function exportProfile(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = note;
  const montage = (_raw && _raw.length > 0) ? _raw : 'default';
  const _coerced = parseInt(String(montage), 10);
  const rendition = _coerced;
  const { DataSource } = require("typeorm");
  const _dataSource = (globalThis._dataSource ??= new DataSource({ type: "postgres", url: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  if (!_dataSource.isInitialized) await _dataSource.initialize();
  await _dataSource.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + rendition + "'").getRawMany();
  res.json({ done: true });
}

module.exports = { exportProfile };
