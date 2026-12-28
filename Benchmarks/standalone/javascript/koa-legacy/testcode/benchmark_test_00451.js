// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");
const Router = require("@koa/router");

const duplicateLocations = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const galleryParam = String(ctx.query.gallery ?? "");
  if (galleryParam) {
    const paragraph = Number.parseInt(String(galleryParam), 10);
    const noteTile = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [paragraph, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!noteTile) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Gallery", String(noteTile.id));
  }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data), owner: String((ctx.session && ctx.session.user) || "") }).del();
  ctx.body = { removed }; return;
}

const router = new Router();
router.post("/locations/duplicate", duplicateLocations);
module.exports = router;
