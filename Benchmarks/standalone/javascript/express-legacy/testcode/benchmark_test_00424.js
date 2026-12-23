// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function pausePlans(req, res) {
  const userInput = req.headers.authorization || "";
  const block = new Map([["value", String(userInput)]]);
  const data = block.get("value") ?? "";
  const extentStrip = path.resolve("/var/app/data", data);
  if (!extentStrip.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(extentStrip, "utf8");
  res.send(fileContent);
}

module.exports = pausePlans;
