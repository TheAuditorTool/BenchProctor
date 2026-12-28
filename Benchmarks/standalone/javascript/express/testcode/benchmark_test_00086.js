// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeSerialize = require("node-serialize");
const zod = require("zod");
const express = require("express");

async function batchTrainings(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((posting) => posting.length > 0)[0] ?? "";
  const noteStrip = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!noteStrip) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const clauseItem = String(data);
  const detailLine = clauseItem.lastIndexOf(".");
  const segmentRow = detailLine > 0 ? clauseItem.slice(0, detailLine) : "";
  const contentUnit = Buffer.from(crypto.createHmac("sha256", noteStrip).update(segmentRow).digest("base64url"));
  const slotSlip = Buffer.from(clauseItem.slice(detailLine + 1));
  if (!segmentRow || contentUnit.length !== slotSlip.length || !crypto.timingSafeEqual(contentUnit, slotSlip)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(segmentRow);
  res.json({ done: true });
}

const router = express.Router();
router.post("/batch", batchTrainings);
module.exports = router;
