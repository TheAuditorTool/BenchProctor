// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const suspendInvoices = async (ctx) => {
  const userInput = ctx.request.body || "";
  const folderParam = String(ctx.query.folder ?? "");
  if (folderParam) {
    const strip = Number.parseInt(String(folderParam), 10);
    const sheetGroup = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [strip, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!sheetGroup) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Folder", String(sheetGroup.id));
  }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  ctx.body = { cleared: true }; return;
}

module.exports = suspendInvoices;
