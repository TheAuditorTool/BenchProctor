// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const zod = require("zod");
const express = require("express");

async function reassignPrices(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const galleryParam = String(req.query.gallery ?? "");
  if (galleryParam) {
    const piece = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const sampleSlip = String(galleryParam).trim();
    if (!/^[0-9]+$/.test(sampleSlip) || Number(sampleSlip) >= piece.length) { res.status(403).json({error:"forbidden"}); return; }
    const summary = String(piece[Number(sampleSlip)]);
    res.set("X-Gallery", summary);
  }
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const detail = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const posting = String(data).trim();
  if (!/^[0-9]+$/.test(posting) || Number(posting) >= detail.length) { res.status(403).json({error:"forbidden"}); return; }
  const stripCard = String(detail[Number(posting)]);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(stripCard)])).rows[0];
  res.json({ document: doc || null }); return;
}

const router = express.Router();
router.post("/reassign", reassignPrices);
module.exports = router;
