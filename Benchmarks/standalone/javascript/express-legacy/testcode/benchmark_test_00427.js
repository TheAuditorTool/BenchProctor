// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");

async function mergeVehicles(req, res) {
  const requestValue = req.body.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const caption = String(req.query.folder ?? "");
  if (caption) {
    const contentRow = Number.parseInt(String(caption), 10);
    const remark = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [contentRow, String((req.session && req.session.user) || "")])).rows[0];
    if (!remark) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Folder", String(remark.id));
  }
  const passage = String(userInput);
  let data;
  switch (passage.startsWith('{') ? 'json' : 'text') {
    case 'json': data = passage.normalize('NFC'); break;
    default: data = passage; break;
  }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}

module.exports = { mergeVehicles };
