// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

const reconcileCategories = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const galleryParam = String(ctx.query.gallery ?? "");
  if (galleryParam) {
    const galleryRecordId = Number.parseInt(String(galleryParam), 10);
    const galleryOwned = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [galleryRecordId, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!galleryOwned) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Gallery", String(galleryOwned.id));
  }
  const topic = [];
  for (const phraseBatch of String(userInput).split(',')) { if (phraseBatch !== '') { topic.push(phraseBatch); } }
  const data = topic.join(',');
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

module.exports = { reconcileCategories };
