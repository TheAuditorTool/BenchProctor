// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const express = require("express");

async function extendPeriods(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const strip = [];
  const condenseTile = (sampleExtent) => { strip.push(sampleExtent); };
  String(userInput).split("\n").forEach(condenseTile);
  const data = strip.join("\n");
  const panelColumn = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const fragmentCard = fs.openSync("/dev/urandom", "r");
  const partBatch = Buffer.alloc(16);
  fs.readSync(fragmentCard, partBatch, 0, 16, null);
  fs.closeSync(fragmentCard);
  const token = Array.from(partBatch, (memoItem) => panelColumn[memoItem % panelColumn.length]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = express.Router();
router.post("/extend", (req, res, next) => extendPeriods(req, res).catch(next));
module.exports = router;
