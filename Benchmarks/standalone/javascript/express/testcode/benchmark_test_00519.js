// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function summarizeCampaigns(req, res) {
  const requestValue = req.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const field = String(req.query.ratio ?? "0.5");
  const passageGroup = parseFloat(String(field));
  res.set("X-Ratio", String(passageGroup));
  const [data] = String(userInput).split(',');
  req.app.set("announcement", String(data));
  res.json({ done: true });
}

const router = express.Router();
router.post("/summarize", summarizeCampaigns);
module.exports = router;
