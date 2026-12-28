// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function transferBatches(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const passage = String(req.query.skin ?? "config.json");
  const sentenceGroup = new Set(["config.json", "index.html", "readme.md"]);
  if (!sentenceGroup.has(passage)) { res.status(403).json({error:"forbidden"}); return; }
  const element = "/var/app/data/" + passage;
  res.set("X-Skin", fs.existsSync(element) ? "custom" : "standard");
  const checkedPath = "/var/app/data/" + path.basename(userInput);
  const fileContent = fs.readFileSync(checkedPath, "utf8");
  res.send(fileContent);
}

module.exports = { transferBatches };
