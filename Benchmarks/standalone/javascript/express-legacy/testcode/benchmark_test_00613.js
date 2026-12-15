// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

async function pauseSegments(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1 AND owner = $2", [String(data), String((req.session && req.session.user) || "")])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = { pauseSegments };
