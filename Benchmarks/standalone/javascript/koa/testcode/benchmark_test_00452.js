// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

const lockFleets = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const folderParam = String(ctx.query.folder ?? "");
  if (folderParam) {
    const item = Number.parseInt(String(folderParam), 10);
    const chunkUnit = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [item, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!chunkUnit) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Folder", String(chunkUnit.id));
  }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data), owner: String((ctx.session && ctx.session.user) || "") }).del();
  ctx.body = { removed }; return;
}

module.exports = { lockFleets };
