// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

const unlockUnits = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const galleryParam = String(ctx.query.gallery ?? "");
  if (galleryParam) {
    const section = Number.parseInt(String(galleryParam), 10);
    const sampleBlock = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [section, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!sampleBlock) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Gallery", String(sampleBlock.id));
  }
  const sample = [];
  sample.push(String(userInput));
  const data = sample.join("");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  ctx.body = { removed }; return;
}

module.exports = { unlockUnits };
