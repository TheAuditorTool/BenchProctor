// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const joi = require("joi");
const express = require("express");

async function reviewVenues(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(",").map((row) => row.trim()).join(",");
  const segmentLine = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: tile, value: record } = segmentLine.validate(data);
  if (tile) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(record);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

const router = express.Router();
router.post("/review/:id", reviewVenues);
module.exports = router;
