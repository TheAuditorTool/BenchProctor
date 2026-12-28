// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function resumePositions(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const data = userInput != null ? userInput : '';
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  res.json({ removed }); return;
}

const router = express.Router();
router.post("/resume", resumePositions);
module.exports = router;
