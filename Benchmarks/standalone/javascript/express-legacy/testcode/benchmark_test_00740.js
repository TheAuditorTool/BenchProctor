// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function summarizeReceipts(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const token = Date.now().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = express.Router();
router.post("/summarize", (req, res, next) => summarizeReceipts(req, res).catch(next));
module.exports = router;
