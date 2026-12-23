// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const confirmPledges = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const entry = String(ctx.query.include ?? "own");
  if (entry === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Include", entry === "all" ? "all" : "own");
  const fragmentField = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = fragmentField.value;
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data), owner: String((ctx.session && ctx.session.user) || "") }).del();
  ctx.body = { removed }; return;
}

module.exports = confirmPledges;
