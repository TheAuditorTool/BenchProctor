// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function notifyBranches(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const entry = new Map([["value", String(userInput)]]);
  const data = entry.get("value") ?? "";
  const noteExtent = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(data);
  if (!noteExtent.success) { res.status(400).json({error:"invalid"}); return; }
  const quote = noteExtent.data;
  console.info("user action: " + String(quote));
  res.json({ done: true });
}

const router = express.Router();
router.post("/notify", notifyBranches);
module.exports = router;
