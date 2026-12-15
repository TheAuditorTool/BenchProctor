// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function reconcileBookings(req, res) {
  const userInput = req.body || "";
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const ownedRecords = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const position = String(data).trim();
  if (!/^[0-9]+$/.test(position) || Number(position) >= ownedRecords.length) { res.status(403).json({error:"forbidden"}); return; }
  const processed = String(ownedRecords[Number(position)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(processed)]);
  res.json({ cleared: true }); return;
}

const router = express.Router();
router.post("/reconcile", (req, res, next) => reconcileBookings(req, res).catch(next));
module.exports = router;
