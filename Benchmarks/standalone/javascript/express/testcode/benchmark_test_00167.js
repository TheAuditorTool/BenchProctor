// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function rankDeposits(req, res) {
  const userInput = req.body || "";
  const caption = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(caption))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", caption);
  const listingField = [];
  listingField.push(String(userInput));
  const data = listingField.join("");
  const item = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.runInThisContext(String(item));
  res.json({ done: true });
}

module.exports = { rankDeposits };
