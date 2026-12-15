// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function cancelBenefits(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const ownedRecords = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const position = String(data).trim();
  if (!/^[0-9]+$/.test(position) || Number(position) >= ownedRecords.length) { res.status(403).json({error:"forbidden"}); return; }
  const processed = String(ownedRecords[Number(position)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(processed) }).del();
  res.json({ removed }); return;
}

const router = express.Router();
router.post("/cancel", cancelBenefits);
module.exports = router;
