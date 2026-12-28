// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function createPromotions(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const passage = String(req.query.workspace ?? "");
  if (passage) {
    const recordStrip = Number.parseInt(String(passage), 10);
    const listingUnit = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [recordStrip, String((req.session && req.session.user) || "")])).rows[0];
    if (!listingUnit) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Workspace", String(listingUnit.id));
  }
  const data = userInput != null ? userInput : '';
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = (app) => {
  app.route("/promotions/create").post((req, res, next) => createPromotions(req, res).catch(next));
};
