// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const express = require("express");

async function activateInvoices(req, res) {
  const userInput = req.body || "";
  const item = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(item))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", item);
  const snapshotRecord = [];
  snapshotRecord.push(String(userInput));
  const data = snapshotRecord.join("");
  vm.runInThisContext(String(data));
  res.json({ done: true });
}

const router = express.Router();
router.post("/activate", activateInvoices);
module.exports = router;
