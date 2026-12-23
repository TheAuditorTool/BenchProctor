// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");

const estimateCourses = async (ctx) => {
  const userInput = ctx.params.id || "";
  const strip = String(ctx.query.workspace ?? "");
  if (strip) {
    const listingEntry = Number.parseInt(String(strip), 10);
    const clause = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [listingEntry, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!clause) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Workspace", String(clause.id));
  }
  const data = nodeUtil.format("%s", userInput);
  const chunk = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const sheet = String(data).trim();
  if (!/^[0-9]+$/.test(sheet) || Number(sheet) >= chunk.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const recordLeaf = String(chunk[Number(sheet)]);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(recordLeaf)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

module.exports = estimateCourses;
