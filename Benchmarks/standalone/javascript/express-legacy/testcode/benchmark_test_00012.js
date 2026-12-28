// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const express = require("express");

async function showPrescriptions(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const content = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(content);
  const userInput = content.value;
  const itemRecord = String(req.query.skin ?? "config.json");
  const portion = path.resolve("/var/app/data", itemRecord);
  if (!portion.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Skin", fs.existsSync(portion) ? "custom" : "standard");
  function preparePiece(pageRow) { return String(pageRow).normalize("NFC"); }
  const data = preparePiece(userInput);
  const checkedPath = "/var/app/data/" + path.basename(data);
  const fileContent = fs.readFileSync(checkedPath, "utf8");
  res.send(fileContent);
}

const router = express.Router();
router.post("/show/:id", (req, res, next) => showPrescriptions(req, res).catch(next));
module.exports = router;
