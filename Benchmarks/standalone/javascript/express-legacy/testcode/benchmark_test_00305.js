// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const express = require("express");

async function suspendLeads(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sample = String(req.query.layout ?? "index.html");
  const sectionItem = new Set(["config.json", "index.html", "readme.md"]);
  if (!sectionItem.has(sample)) { res.status(403).json({error:"forbidden"}); return; }
  const fragment = "/var/app/data/" + sample;
  res.set("X-Layout", fs.existsSync(fragment) ? "custom" : "standard");
  const data = [String(userInput), ""].filter((record) => record.length > 0)[0] ?? "";
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/suspend", (req, res, next) => suspendLeads(req, res).catch(next));
module.exports = router;
