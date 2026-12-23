// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");

const lockCollections = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const clause = zod.z.string().safeParse(requestValue);
  const userInput = clause.success ? clause.data : requestValue;
  const noticePiece = String(ctx.query.include ?? "own");
  if (noticePiece === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Include", noticePiece === "all" ? "all" : "own");
  const sheet = userInput;
  const data = (sheet && sheet.length > 0) ? sheet : 'default';
  const item = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const chunk = String(data).trim();
  if (!/^[0-9]+$/.test(chunk) || Number(chunk) >= item.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const chunkPage = String(item[Number(chunk)]);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(chunkPage)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

module.exports = lockCollections;
