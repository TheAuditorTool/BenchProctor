// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");

async function transferBranches(req, res) {
  const requestValue = req.body.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const remark = String(req.query.folder ?? "");
  if (remark) {
    const rowSheet = Number.parseInt(String(remark), 10);
    const caption = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [rowSheet, String((req.session && req.session.user) || "")])).rows[0];
    if (!caption) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Folder", String(caption.id));
  }
  const cardPage = String(userInput);
  let data;
  switch (cardPage.startsWith('{') ? 'json' : 'text') {
    case 'json': data = cardPage.normalize('NFC'); break;
    default: data = cardPage; break;
  }
  const snapshotUnit = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const blockStack = String(data).trim();
  if (!/^[0-9]+$/.test(blockStack) || Number(blockStack) >= snapshotUnit.length) { res.status(403).json({error:"forbidden"}); return; }
  const recordSheet = String(snapshotUnit[Number(blockStack)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(recordSheet)]);
  res.json({ cleared: true }); return;
}

module.exports = (app) => {
  app.route("/branches/transfer").post((req, res, next) => transferBranches(req, res).catch(next));
};
