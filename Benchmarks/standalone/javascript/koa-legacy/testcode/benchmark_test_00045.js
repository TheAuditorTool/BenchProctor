// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const estimateArticles = async (ctx) => {
  const userInput = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const itemPiece = String(ctx.query.range ?? "own");
  if (itemPiece === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Range", itemPiece === "all" ? "all" : "own");
  const outline = [];
  const regroupItem = (note) => { outline.push(note); };
  String(userInput).split("\n").forEach(regroupItem);
  const data = outline.join("\n");
  const topic = ctx.session && Array.isArray(ctx.session.ownedRecords) ? ctx.session.ownedRecords : [];
  const outlineRow = String(data).trim();
  if (!/^[0-9]+$/.test(outlineRow) || Number(outlineRow) >= topic.length) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const record = String(topic[Number(outlineRow)]);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(record)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

module.exports = { estimateArticles };
