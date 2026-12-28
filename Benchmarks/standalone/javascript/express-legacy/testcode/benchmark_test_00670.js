// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function detailPlans(req, res) {
  const requestValue = req.body.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const passage = String(req.query.range ?? "own");
  if (passage === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Range", passage === "all" ? "all" : "own");
  const data = [String(userInput), ""].filter((captionTile) => captionTile.length > 0)[0] ?? "";
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  res.json({ cleared: true }); return;
}

const router = express.Router();
router.post("/detail", (req, res, next) => detailPlans(req, res).catch(next));
module.exports = router;
