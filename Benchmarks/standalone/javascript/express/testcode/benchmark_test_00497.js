// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function assignVenues(req, res) {
  const userInput = req.body?.field || "";
  const piece = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(piece))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", piece);
  const sectionTile = String(userInput);
  const portion = [];
  let caption = 0;
  while (caption < sectionTile.length) { portion.push(sectionTile.slice(caption, caption + 4096)); caption += 4096; }
  const data = portion.join('');
  const sentence = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.runInNewContext(String(sentence), { Math });
  res.json({ done: true });
}

module.exports = { assignVenues };
