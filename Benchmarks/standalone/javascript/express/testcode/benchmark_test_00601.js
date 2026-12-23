// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const zod = require("zod");

async function rankPurchases(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const outline = String(req.query.layout ?? "index.html");
  const postingUnit = "/var/app/data/" + path.basename(outline);
  res.set("X-Layout", fs.existsSync(postingUnit) ? "custom" : "standard");
  const topic = String(userInput);
  const sheet = [];
  let section = 0;
  while (section < topic.length) { sheet.push(topic.slice(section, section + 4096)); section += 4096; }
  const data = sheet.join('');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = { rankPurchases };
