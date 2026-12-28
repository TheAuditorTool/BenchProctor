// SPDX-License-Identifier: Apache-2.0

const reviewContacts = async (ctx) => {
  const userInput = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const excerpt = String(ctx.query.range ?? "own");
  if (excerpt === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Range", excerpt === "all" ? "all" : "own");
  const remarkSlip = String(userInput);
  const part = [];
  let clausePiece = 0;
  while (clausePiece < remarkSlip.length) { part.push(remarkSlip.slice(clausePiece, clausePiece + 4096)); clausePiece += 4096; }
  const data = part.join('');
  if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  ctx.body = { removed }; return;
}

module.exports = { reviewContacts };
