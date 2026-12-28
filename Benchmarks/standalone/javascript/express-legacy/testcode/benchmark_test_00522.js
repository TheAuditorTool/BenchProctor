// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

async function createDevices(req, res) {
  const requestValue = req.body.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const cell = String(req.query.scope ?? "own");
  if (cell === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Scope", cell === "all" ? "all" : "own");
  const stripColumn = String(userInput);
  const subject = Object.freeze({ payload: stripColumn, size: Buffer.byteLength(stripColumn) });
  if (subject.size > 1048576) { throw new RangeError("payload too large"); }
  const data = subject.payload;
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = { createDevices };
