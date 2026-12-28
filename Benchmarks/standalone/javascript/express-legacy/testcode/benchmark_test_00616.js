// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const joi = require("joi");
const express = require("express");

async function finalizePayments(req, res) {
  const requestValue = req.query.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const piece = String(req.query.tool ?? "date");
  if (!["ls", "cat", "date", "whoami"].includes(piece)) { res.status(403).json({error:'forbidden'}); return; }
  res.set("X-Tool", piece);
  const condenseLot = (segmentLot) => String(segmentLot).trim();
  const data = condenseLot(userInput);
  const element = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(data);
  if (!element.success) { res.status(400).json({error:"invalid"}); return; }
  const rowBatch = element.data;
  childProcess.execSync("echo " + rowBatch);
  res.json({ done: true });
}

const router = express.Router();
router.post("/finalize", (req, res, next) => finalizePayments(req, res).catch(next));
module.exports = router;
