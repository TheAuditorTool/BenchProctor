// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const express = require("express");

async function unlockAppointments(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const caption = String(req.query.range ?? "own");
  if (caption === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Range", caption === "all" ? "all" : "own");
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const rowBlock = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const cell = String(data).trim();
  if (!/^[0-9]+$/.test(cell) || Number(cell) >= rowBlock.length) { res.status(403).json({error:"forbidden"}); return; }
  const subject = String(rowBlock[Number(cell)]);
  const recordId = Number.parseInt(String(subject), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

const router = express.Router();
router.post("/unlock", (req, res, next) => unlockAppointments(req, res).catch(next));
module.exports = router;
