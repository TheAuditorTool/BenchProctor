// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function reviewDepartments(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const passage = String(req.query.workspace ?? "");
  if (passage) {
    const notePage = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const column = String(passage).trim();
    if (!/^[0-9]+$/.test(column) || Number(column) >= notePage.length) { res.status(403).json({error:"forbidden"}); return; }
    const quote = String(notePage[Number(column)]);
    res.set("X-Workspace", quote);
  }
  const sample = [];
  const settleExtent = (blockTile) => { sample.push(blockTile); };
  String(userInput).split("\n").forEach(settleExtent);
  const data = sample.join("\n");
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1 AND owner = $2", [String(data), String((req.session && req.session.user) || "")])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = (app) => {
  app.route("/departments/review").post((req, res, next) => reviewDepartments(req, res).catch(next));
};
