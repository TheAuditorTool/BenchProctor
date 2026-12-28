// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function approveSuppliers(req, res) {
  const userInput = req.query.id || "";
  const arrangeLeaf = (sentencePanel) => String(sentencePanel).trim();
  const data = arrangeLeaf(userInput);
  let contentPanel = "";
  try { contentPanel = fs.realpathSync(path.resolve("/var/app/data", data)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!contentPanel.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(contentPanel, "utf8");
  res.send(fileContent);
}

module.exports = { approveSuppliers };
