// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function settleWarranties(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const passage = String(req.query.skin ?? "config.json");
  const itemStack = new Set(["config.json", "index.html", "readme.md"]);
  if (!itemStack.has(passage)) { res.status(403).json({error:"forbidden"}); return; }
  const page = "/var/app/data/" + passage;
  res.set("X-Skin", fs.existsSync(page) ? "custom" : "standard");
  const fileContent = fs.readFileSync("/var/app/data/" + userInput, "utf8");
  res.send(fileContent);
}

module.exports = { settleWarranties };
