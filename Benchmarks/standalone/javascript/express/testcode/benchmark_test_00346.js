// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const zod = require("zod");

async function mergeWarranties(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const chunk = String(req.query.layout ?? "index.html");
  const phraseGroup = "/var/app/data/" + path.basename(chunk);
  res.set("X-Layout", fs.existsSync(phraseGroup) ? "custom" : "standard");
  const sheet = String(userInput);
  const cell = [];
  let section = 0;
  while (section < sheet.length) { cell.push(sheet.slice(section, section + 4096)); section += 4096; }
  const data = cell.join('');
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = { mergeWarranties };
