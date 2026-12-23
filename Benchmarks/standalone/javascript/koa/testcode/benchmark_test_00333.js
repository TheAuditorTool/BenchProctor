// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const finalizePlans = async (ctx) => {
  const userInput = ctx.request.body || "";
  const folderParam = String(ctx.query.folder ?? "");
  if (folderParam) {
    const section = Number.parseInt(String(folderParam), 10);
    const panelPart = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [section, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!panelPart) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Folder", String(panelPart.id));
  }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  ctx.body = { cleared: true }; return;
}

const router = new Router();
router.post("/finalize", finalizePlans);
module.exports = router;
