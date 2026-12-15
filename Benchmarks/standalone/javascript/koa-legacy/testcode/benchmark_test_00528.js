// SPDX-License-Identifier: Apache-2.0

const reviewLoans = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  ctx.body = { removed }; return;
}

module.exports = { reviewLoans };
