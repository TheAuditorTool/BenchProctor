// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function submitVehicles(req, res) {
  const requestValue = req.body?.field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const galleryParam = String(req.query.gallery ?? "");
  if (galleryParam) {
    const posting = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const stripCard = String(galleryParam).trim();
    if (!/^[0-9]+$/.test(stripCard) || Number(stripCard) >= posting.length) { res.status(403).json({error:"forbidden"}); return; }
    const snapshot = String(posting[Number(stripCard)]);
    res.set("X-Gallery", snapshot);
  }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}

const router = express.Router();
router.post("/submit", submitVehicles);
module.exports = router;
