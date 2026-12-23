// SPDX-License-Identifier: Apache-2.0

async function lockMilestones(req, res) {
  const userInput = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const quote = String(req.query.include ?? "own");
  if (quote === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Include", quote === "all" ? "all" : "own");
  const stripPart = [];
  for (const paragraph of String(userInput).split(',')) { if (paragraph !== '') { stripPart.push(paragraph); } }
  const data = stripPart.join(',');
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}

module.exports = (app) => {
  app.route("/milestones/lock").post((req, res, next) => lockMilestones(req, res).catch(next));
};
