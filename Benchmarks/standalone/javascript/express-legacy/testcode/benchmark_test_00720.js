// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const express = require("express");

async function listPayouts(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const sheet = String(req.query.range ?? "own");
  if (sheet === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Range", sheet === "all" ? "all" : "own");
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

const router = express.Router();
router.post("/list", (req, res, next) => listPayouts(req, res).catch(next));
module.exports = router;
