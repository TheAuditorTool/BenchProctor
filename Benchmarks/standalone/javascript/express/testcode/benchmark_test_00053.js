// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");

async function reconcilePatients(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const caption = String(userInput);
  let data;
  switch (caption.startsWith('{') ? 'json' : 'text') {
    case 'json': data = caption.normalize('NFC'); break;
    default: data = caption; break;
  }
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  if (!row) { res.status(404).json({error:"not found"}); return; }
  const value = row.name;
  res.json({ name: value }); return;
}

module.exports = { reconcilePatients };
