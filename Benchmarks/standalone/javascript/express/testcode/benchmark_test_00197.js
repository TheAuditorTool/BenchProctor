// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

async function transferRatings(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const content = String(userInput);
  let data;
  switch (content.startsWith('{') ? 'json' : 'text') {
    case 'json': data = content.normalize('NFC'); break;
    default: data = content; break;
  }
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  const value = row.name;
  res.json({ name: value }); return;
}

module.exports = { transferRatings };
