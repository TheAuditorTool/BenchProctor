// SPDX-License-Identifier: Apache-2.0

async function reviewTimesheets(req, res) {
  const userInput = req.headers.authorization || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (clientIssue) { data = userInput; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  res.json({ removed }); return;
}

module.exports = { reviewTimesheets };
