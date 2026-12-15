// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function notifyLeases(req, res) {
  const requestValue = req.body.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(userInput)]);
  res.json({ cleared: true }); return;
}

const router = express.Router();
router.post("/notify", (req, res, next) => notifyLeases(req, res).catch(next));
module.exports = router;
