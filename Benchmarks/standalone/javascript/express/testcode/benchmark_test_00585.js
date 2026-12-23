// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function publishCategories(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sheet = String(req.query.template ?? "readme.md");
  const captionRow = new Set(["config.json", "index.html", "readme.md"]);
  if (!captionRow.has(sheet)) { res.status(403).json({error:"forbidden"}); return; }
  const paragraph = "/var/app/data/" + sheet;
  res.set("X-Template", fs.existsSync(paragraph) ? "custom" : "standard");
  const section = [];
  for (const outline of String(userInput).split(',')) { if (outline !== '') { section.push(outline); } }
  const data = section.join(',');
  fs.writeFileSync("/var/uploads/" + data, "data");
  res.json({ done: true });
}

module.exports = publishCategories;
