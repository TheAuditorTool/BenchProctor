// SPDX-License-Identifier: Apache-2.0

const publishTeams = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const strip = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(strip);
  const userInput = strip.value;
  const listingGroup = String(ctx.query.range ?? "own");
  if (listingGroup === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Range", listingGroup === "all" ? "all" : "own");
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (handlerProblem) { data = String(userInput); }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  ctx.body = { removed }; return;
}

module.exports = publishTeams;
