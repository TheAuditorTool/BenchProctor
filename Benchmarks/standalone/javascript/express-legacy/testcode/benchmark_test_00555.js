// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function submitContacts(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const knex = require("knex");
  const _knex = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await _knex.raw("SELECT * FROM users WHERE id = '" + data + "'");
  res.json({ done: true });
}

const router = express.Router();
router.post("/submit", (req, res, next) => submitContacts(req, res).catch(next));
module.exports = router;
