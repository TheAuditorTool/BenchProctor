// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

async function unlockLots(req, res) {
  const requestValue = req.cookies.session_token || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = decodeURIComponent(userInput);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = { unlockLots };
