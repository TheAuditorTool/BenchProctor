// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

const splitCourses = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const excerpt = String(ctx.query.workspace ?? "");
  if (excerpt) {
    const clauseCard = Number.parseInt(String(excerpt), 10);
    const sample = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [clauseCard, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!sample) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Workspace", String(sample.id));
  }
  const [data] = String(userInput).split(',');
  const part = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const panelPart = String(data).trim();
  if (!/^[0-9]+$/.test(panelPart) || Number(panelPart) >= part.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const extentPanel = String(part[Number(panelPart)]);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(extentPanel)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

module.exports = { splitCourses };
