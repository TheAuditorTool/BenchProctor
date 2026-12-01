// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function collectDigest(req, res) {
  const preface = process.env.SHIPPING_INPUT_0045 || "";
  const parcel = nodeUtil.format("%s", preface);
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(parcel)) { res.status(400).json({error:"invalid"}); return; }
  const consignment = parcel;
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + consignment + "'");
  res.json({ done: true });
}

module.exports = { collectDigest };
