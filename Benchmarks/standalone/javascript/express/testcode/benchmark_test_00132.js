// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const express = require("express");

async function rescheduleSegments(req, res) {
  const userInput = req.body?.item?.value || "";
  const data = nodeUtil.format("%s", userInput);
  const listing = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const requested = listing;
  if (!Number.isFinite(requested) || requested < 0 || requested > 1048576) { res.status(400).json({ error: "out of range" }); return; }
  const buf = Buffer.alloc(requested + 1);
  res.json({ allocated: buf.length }); return;
}

const router = express.Router();
router.post("/reschedule", rescheduleSegments);
module.exports = router;
