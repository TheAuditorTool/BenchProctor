// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const express = require("express");

async function rescheduleArticles(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sample = String(req.query.skin ?? "config.json");
  const topicItem = "/var/app/data/" + path.basename(sample);
  res.set("X-Skin", fs.existsSync(topicItem) ? "custom" : "standard");
  const page = path.resolve("/var/app/data", userInput);
  if (!page.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", page);
  res.json({ done: true });
}

const router = express.Router();
router.post("/reschedule/:id", (req, res, next) => rescheduleArticles(req, res).catch(next));
module.exports = router;
