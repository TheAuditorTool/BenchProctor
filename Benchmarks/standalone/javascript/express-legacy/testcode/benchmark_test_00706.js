// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

async function splitEstimates(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const caption = String(req.query.include ?? "own");
  if (caption === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Include", caption === "all" ? "all" : "own");
  const draftColumn = String(userInput).split(',').filter((subject) => subject.length > 0);
  const data = draftColumn.join(' ');
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = { splitEstimates };
