// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

const batchWishlists = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const galleryParam = String(ctx.query.gallery ?? "");
  if (galleryParam) {
    const galleryRecordId = Number.parseInt(String(galleryParam), 10);
    const galleryOwned = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [galleryRecordId, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!galleryOwned) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Gallery", String(galleryOwned.id));
  }
  const record = [];
  for (const topicRow of String(userInput).split(',')) { if (topicRow !== '') { record.push(topicRow); } }
  const data = record.join(',');
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1 AND owner = $2", [String(data), String((ctx.session && ctx.session.user) || "")])).rows[0];
  ctx.body = { document: doc || null }; return;
}

module.exports = { batchWishlists };
