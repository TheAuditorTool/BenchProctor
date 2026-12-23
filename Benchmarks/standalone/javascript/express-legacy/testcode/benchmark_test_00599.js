// SPDX-License-Identifier: Apache-2.0

async function submitAccounts(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const paragraph = String(req.query.range ?? "own");
  if (paragraph === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Range", paragraph === "all" ? "all" : "own");
  const data = `${userInput}`;
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  res.json({ removed }); return;
}

module.exports = (app) => {
  app.route("/accounts/submit").post((req, res, next) => submitAccounts(req, res).catch(next));
};
