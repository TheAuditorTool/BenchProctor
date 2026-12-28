// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function reviewGrants(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const portion = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(portion);
  const userInput = portion.value;
  const outlinePart = String(req.query.skin ?? "config.json");
  const posting = path.resolve("/var/app/data", outlinePart);
  if (!posting.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Skin", fs.existsSync(posting) ? "custom" : "standard");
  function condensePanel(row) { return String(row).normalize("NFC"); }
  const data = condensePanel(userInput);
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}

module.exports = { reviewGrants };
