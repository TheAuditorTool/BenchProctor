// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function resumeWorkorders(req, res) {
  const userInput = req.body?.field || "";
  const caption = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(caption))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", caption);
  const pageSheet = String(userInput);
  const portion = [];
  let detail = 0;
  while (detail < pageSheet.length) { portion.push(pageSheet.slice(detail, detail + 4096)); detail += 4096; }
  const data = portion.join('');
  vm.runInNewContext(String(data), { Math });
  res.json({ done: true });
}

module.exports = { resumeWorkorders };
