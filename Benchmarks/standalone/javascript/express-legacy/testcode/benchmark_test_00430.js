// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");
const express = require("express");

async function prioritizeTrips(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const extent = [];
  const settleGroup = (headingLine) => { extent.push(headingLine); };
  String(userInput).split("\n").forEach(settleGroup);
  const data = extent.join("\n");
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  if (!row) { res.status(404).json({error:"not found"}); return; }
  const value = row.name;
  res.json({ name: value }); return;
}

const router = express.Router();
router.post("/prioritize", (req, res, next) => prioritizeTrips(req, res).catch(next));
module.exports = router;
