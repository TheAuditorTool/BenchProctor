// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function showWorkorders(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const folderOwnedRecords = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const folderPosition = String(folderParam).trim();
    if (!/^[0-9]+$/.test(folderPosition) || Number(folderPosition) >= folderOwnedRecords.length) { res.status(403).json({error:"forbidden"}); return; }
    const folderProcessed = String(folderOwnedRecords[Number(folderPosition)]);
    res.set("X-Folder", folderProcessed);
  }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(userInput)]);
  res.json({ cleared: true }); return;
}

module.exports = { showWorkorders };
