// SPDX-License-Identifier: Apache-2.0

const notifyReturns = async (ctx) => {
  const userInput = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const phrasePart = String(ctx.query.range ?? "own");
  if (phrasePart === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Range", phrasePart === "all" ? "all" : "own");
  const sample = String(userInput);
  const part = [];
  let section = 0;
  while (section < sample.length) { part.push(sample.slice(section, section + 4096)); section += 4096; }
  const data = part.join('');
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  ctx.body = { removed }; return;
}

module.exports = { notifyReturns };
