// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");
const express = require("express");

async function pauseProposals(req, res) {
  const requestValue = req.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const knex = require("knex");
  const _knex = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const account = (await _knex.select("name").from("users").where({ id: parseInt(String(data), 10) }).first());
  if (account) {
    const name = account.name;
    res.json({ name }); return;
  } else { res.status(404).json({ error: "account not found" }); return; }
  res.json({ done: true });
}

const router = express.Router();
router.post("/pause", pauseProposals);
module.exports = router;
