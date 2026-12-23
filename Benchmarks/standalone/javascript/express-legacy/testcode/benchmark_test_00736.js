// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

async function holdTerms(req, res) {
  const requestValue = req.cookies.session_token || "";
  const userInput = joi.string().validate(requestValue).value;
  const galleryParam = String(req.query.gallery ?? "");
  if (galleryParam) {
    const element = Number.parseInt(String(galleryParam), 10);
    const tileRow = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [element, String((req.session && req.session.user) || "")])).rows[0];
    if (!tileRow) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Gallery", String(tileRow.id));
  }
  const data = Buffer.from(userInput, "base64").toString();
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = (app) => {
  app.route("/terms/hold").post((req, res, next) => holdTerms(req, res).catch(next));
};
