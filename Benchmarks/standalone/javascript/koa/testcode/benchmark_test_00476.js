// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const reconcileSuppliers = async (ctx) => {
  const userInput = ctx.request.headers["user-agent"] || "";
  const section = [];
  for (const titleSheet of String(userInput).split(',')) { if (titleSheet !== '') { section.push(titleSheet); } }
  const data = section.join(',');
  if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  ctx.body = { document: doc || null }; return;
}

module.exports = reconcileSuppliers;
