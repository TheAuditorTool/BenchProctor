// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function resumeTrips(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const piece = String(req.query.scope ?? "own");
  if (piece === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Scope", piece === "all" ? "all" : "own");
  const data = String(userInput).replace(/\u0000/g, "");
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = { resumeTrips };
