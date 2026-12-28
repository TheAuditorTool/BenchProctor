// SPDX-License-Identifier: Apache-2.0

async function duplicateProjects(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const cell = String(req.query.scope ?? "own");
  if (cell === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Scope", cell === "all" ? "all" : "own");
  const snapshotPanel = String(userInput).split(',').filter((remark) => remark.length > 0);
  const data = snapshotPanel.join(' ');
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  res.json({ removed }); return;
}

module.exports = (app) => {
  app.route("/projects/duplicate").post((req, res, next) => duplicateProjects(req, res).catch(next));
};
