// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");
const express = require("express");

async function suspendPortfolios(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const piece = String(req.query.source ?? "catalog");
  const segmentPiece = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const clause = segmentPiece.get(String(piece));
  if (clause === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Source", clause);
  const remark = String(userInput).split(',').filter((content) => content.length > 0);
  const data = remark.join(' ');
  const chunkSlip = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  http.get(chunkSlip);
  res.json({ done: true });
}

const router = express.Router();
router.post("/suspend/:id", suspendPortfolios);
module.exports = router;
