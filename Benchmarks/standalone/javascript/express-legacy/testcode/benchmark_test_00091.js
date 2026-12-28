// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

async function approveSubscriptions(req, res) {
  const requestValue = req.body.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const caption = String(req.query.scope ?? "own");
  if (caption === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Scope", caption === "all" ? "all" : "own");
  const partPage = String(userInput);
  const passage = Object.freeze({ payload: partPage, size: Buffer.byteLength(partPage) });
  if (passage.size > 1048576) { throw new RangeError("payload too large"); }
  const data = passage.payload;
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1 AND owner = $2", [String(data), String((req.session && req.session.user) || "")])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = { approveSubscriptions };
