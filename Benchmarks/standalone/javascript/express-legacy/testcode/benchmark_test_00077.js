// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const express = require("express");

async function reviewRefunds(req, res) {
  const userInput = req.params.id || "";
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

const router = express.Router();
router.post("/review/:id", (req, res, next) => reviewRefunds(req, res).catch(next));
module.exports = router;
