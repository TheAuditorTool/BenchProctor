// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const cancelTours = async (ctx) => {
  const userInput = ctx.params.id || "";
  const cellLine = String(ctx.query.folder ?? "");
  if (cellLine) {
    const rowEntry = Number.parseInt(String(cellLine), 10);
    const segmentExtent = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [rowEntry, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!segmentExtent) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Folder", String(segmentExtent.id));
  }
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ? AND owner = ?", ["", String(data), String((ctx.session && ctx.session.user) || "")]);
  ctx.body = { cleared: true }; return;
}

module.exports = { cancelTours };
