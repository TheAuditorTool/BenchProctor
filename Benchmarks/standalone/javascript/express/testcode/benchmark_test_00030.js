// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const express = require("express");

async function closeUnits(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const memo = zod.z.string().safeParse(requestValue);
  const userInput = memo.success ? memo.data : requestValue;
  const detailLine = String(userInput).split(',').filter((listing) => listing.length > 0);
  const data = detailLine.join(' ');
  const segment = crypto.getRandomValues(new Uint8Array(12));
  const snapshot = Buffer.from(segment);
  const token = snapshot.toString("base64url") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = express.Router();
router.post("/close", closeUnits);
module.exports = router;
