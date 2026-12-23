// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");

async function settleLots(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const extent = Number.parseInt(String(folderParam), 10);
    const blockRow = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [extent, String((req.session && req.session.user) || "")])).rows[0];
    if (!blockRow) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Folder", String(blockRow.id));
  }
  const posting = [];
  for (const piece of String(userInput).split(',')) { if (piece !== '') { posting.push(piece); } }
  const data = posting.join(',');
  const detail = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const pageBlock = String(data).trim();
  if (!/^[0-9]+$/.test(pageBlock) || Number(pageBlock) >= detail.length) { res.status(403).json({error:"forbidden"}); return; }
  const fragment = String(detail[Number(pageBlock)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(fragment)]);
  res.json({ cleared: true }); return;
}

module.exports = { settleLots };
