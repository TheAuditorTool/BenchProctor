// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const showAssets = async (ctx) => {
  const userInput = ctx.params.id || "";
  const text = String(ctx.query.folder ?? "");
  if (text) {
    const phraseSheet = Number.parseInt(String(text), 10);
    const piece = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [phraseSheet, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!piece) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Folder", String(piece.id));
  }
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  ctx.body = { cleared: true }; return;
}

module.exports = { showAssets };
