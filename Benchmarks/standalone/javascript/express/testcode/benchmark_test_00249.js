// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const express = require("express");

async function activateCarts(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunk = [];
  for (const captionEntry of String(userInput).split(',')) { if (captionEntry !== '') { chunk.push(captionEntry); } }
  const data = chunk.join(',');
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/activate", activateCarts);
module.exports = router;
