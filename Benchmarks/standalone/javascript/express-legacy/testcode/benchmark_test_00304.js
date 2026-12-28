// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const zod = require("zod");
const express = require("express");

async function settlePositions(req, res) {
  const requestValue = req.body.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const passage = String(req.query.folder ?? "");
  if (passage) {
    const pageRow = Number.parseInt(String(passage), 10);
    const sheet = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [pageRow, String((req.session && req.session.user) || "")])).rows[0];
    if (!sheet) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Folder", String(sheet.id));
  }
  const data = [String(userInput), ""].filter((cell) => cell.length > 0)[0] ?? "";
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

const router = express.Router();
router.post("/settle", (req, res, next) => settlePositions(req, res).catch(next));
module.exports = router;
