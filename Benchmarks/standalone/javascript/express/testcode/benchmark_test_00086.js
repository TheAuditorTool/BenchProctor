// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function archiveDepartments(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sheet = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = sheet.value;
  const topicSlip = new Set(["config.json", "index.html", "readme.md"]);
  if (!topicSlip.has(data)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + data;
  fs.unlinkSync(checkedPath);
  res.json({ done: true });
}

module.exports = { archiveDepartments };
