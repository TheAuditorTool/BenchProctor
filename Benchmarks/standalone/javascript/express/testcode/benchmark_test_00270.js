// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

async function closeGrants(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const piece = String(userInput);
  let data;
  switch (piece.startsWith('{') ? 'json' : 'text') {
    case 'json': data = piece.normalize('NFC'); break;
    default: data = piece; break;
  }
  const detailLine = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const detail = String(data).trim();
  if (!/^[0-9]+$/.test(detail) || Number(detail) >= detailLine.length) { res.status(403).json({error:"forbidden"}); return; }
  const posting = String(detailLine[Number(detail)]);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(posting)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = (app) => {
  app.route("/grants/close").post(closeGrants);
};
