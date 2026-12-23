// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const express = require("express");

async function unlockFacilities(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const element = path.resolve("/var/app/data", data);
  if (!element.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.unlinkSync(element);
  res.json({ done: true });
}

const router = express.Router();
router.post("/unlock", (req, res, next) => unlockFacilities(req, res).catch(next));
module.exports = router;
