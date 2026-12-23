// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function rescheduleWarehouses(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunk = String(req.query.template ?? "readme.md");
  const tileGroup = new Set(["config.json", "index.html", "readme.md"]);
  if (!tileGroup.has(chunk)) { res.status(403).json({error:"forbidden"}); return; }
  const cell = "/var/app/data/" + chunk;
  res.set("X-Template", fs.existsSync(cell) ? "custom" : "standard");
  const paragraph = [];
  for (const sheet of String(userInput).split(',')) { if (sheet !== '') { paragraph.push(sheet); } }
  const data = paragraph.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.writeFileSync("/var/uploads/" + data, "data");
  res.json({ done: true });
}

module.exports = { rescheduleWarehouses };
