// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

const approveWarranties = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const galleryParam = String(ctx.query.gallery ?? "");
  if (galleryParam) {
    const galleryRecordId = Number.parseInt(String(galleryParam), 10);
    const galleryOwned = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [galleryRecordId, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!galleryOwned) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Gallery", String(galleryOwned.id));
  }
  const panel = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = panel.value;
  const panelUnit = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const outline = String(data).trim();
  if (!/^[0-9]+$/.test(outline) || Number(outline) >= panelUnit.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const topic = String(panelUnit[Number(outline)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(topic) }).del();
  ctx.body = { removed }; return;
}

module.exports = { approveWarranties };
