// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

async function batchProposals(req, res) {
  const requestValue = req.cookies.session_token || "";
  const userInput = joi.string().validate(requestValue).value;
  const galleryParam = String(req.query.gallery ?? "");
  if (galleryParam) {
    const listing = Number.parseInt(String(galleryParam), 10);
    const subjectBlock = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [listing, String((req.session && req.session.user) || "")])).rows[0];
    if (!subjectBlock) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Gallery", String(subjectBlock.id));
  }
  const data = Buffer.from(userInput, "base64").toString();
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = { batchProposals };
