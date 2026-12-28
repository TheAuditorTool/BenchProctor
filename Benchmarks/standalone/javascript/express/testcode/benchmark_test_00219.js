// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const express = require("express");

async function lockCarriers(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const clauseItem = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(clauseItem)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", clauseItem);
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(userInput);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/lock", lockCarriers);
module.exports = router;
