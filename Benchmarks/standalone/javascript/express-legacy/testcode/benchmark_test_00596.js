// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function scheduleSurveys(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(userInput) }).del();
  res.json({ removed }); return;
}

const router = express.Router();
router.post("/schedule", (req, res, next) => scheduleSurveys(req, res).catch(next));
module.exports = router;
