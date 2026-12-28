// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

async function lockBudgets(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const caption = String(req.query.include ?? "own");
  if (caption === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Include", caption === "all" ? "all" : "own");
  const itemRecord = String(userInput).split(',').filter((cell) => cell.length > 0);
  const data = itemRecord.join(' ');
  const noteUnit = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const fragmentGroup = String(data).trim();
  if (!/^[0-9]+$/.test(fragmentGroup) || Number(fragmentGroup) >= noteUnit.length) { res.status(403).json({error:"forbidden"}); return; }
  const sentenceSlip = String(noteUnit[Number(fragmentGroup)]);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(sentenceSlip)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = { lockBudgets };
