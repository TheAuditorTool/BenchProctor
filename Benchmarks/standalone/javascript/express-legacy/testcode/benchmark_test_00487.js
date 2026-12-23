// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const express = require("express");

async function splitInspections(req, res) {
  const requestValue = req.body || "";
  const record = zod.z.string().safeParse(requestValue);
  const userInput = record.success ? record.data : requestValue;
  const sheetBatch = new Map([["value", String(userInput)]]);
  const data = sheetBatch.get("value") ?? "";
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

const router = express.Router();
router.post("/split", (req, res, next) => splitInspections(req, res).catch(next));
module.exports = router;
