// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

const notifyTasks = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const galleryParam = String(ctx.query.gallery ?? "");
  if (galleryParam) {
    const sentence = Number.parseInt(String(galleryParam), 10);
    const phraseStrip = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [sentence, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!phraseStrip) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Gallery", String(phraseStrip.id));
  }
  const section = [];
  section.push(String(userInput));
  const data = section.join("");
  const piece = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const quoteBatch = String(data).trim();
  if (!/^[0-9]+$/.test(quoteBatch) || Number(quoteBatch) >= piece.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const paragraphGroup = String(piece[Number(quoteBatch)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(paragraphGroup) }).del();
  ctx.body = { removed }; return;
}

module.exports = notifyTasks;
