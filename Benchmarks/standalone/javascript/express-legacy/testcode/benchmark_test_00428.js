// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");
const express = require("express");

async function reviewProposals(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const stripColumn = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const topicStrip = stripColumn.get(String(data));
  if (topicStrip === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(topicStrip), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

const router = express.Router();
router.post("/review", (req, res, next) => reviewProposals(req, res).catch(next));
module.exports = router;
