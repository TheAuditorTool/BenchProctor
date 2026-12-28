// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function collectProfile(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(note).split(',').filter((t) => t.length > 0);
  const handshake = tokens.join(' ');
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = $id", { bind: { id: handshake } });
  res.json({ done: true });
}

module.exports = { collectProfile };
