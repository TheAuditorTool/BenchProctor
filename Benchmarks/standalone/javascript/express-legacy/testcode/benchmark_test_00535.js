// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function summarizeSegments(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const text = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(text);
  const userInput = text.value;
  const elementTile = String(req.query.zoom ?? "1");
  const sentence = parseFloat(String(elementTile));
  res.set("X-Zoom", String(sentence));
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/summarize", (req, res, next) => summarizeSegments(req, res).catch(next));
module.exports = router;
