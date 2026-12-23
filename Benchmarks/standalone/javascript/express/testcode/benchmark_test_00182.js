// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

async function rankForecasts(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const extent = String(userInput);
  let data;
  switch (extent.startsWith('{') ? 'json' : 'text') {
    case 'json': data = extent.normalize('NFC'); break;
    default: data = extent; break;
  }
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = { rankForecasts };
