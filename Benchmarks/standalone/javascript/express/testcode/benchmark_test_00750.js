// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const zod = require("zod");
const express = require("express");

async function archiveJobs(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const outline = [];
  for (const panelGroup of String(userInput).split(',')) { if (panelGroup !== '') { outline.push(panelGroup); } }
  const data = outline.join(',');
  const cell = path.resolve("/var/app/data", data);
  if (!cell.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", cell);
  res.json({ done: true });
}

const router = express.Router();
router.post("/archive", archiveJobs);
module.exports = router;
