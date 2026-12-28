// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const libxmljs = require("libxmljs");

async function reopenAllocations(req, res) {
  const userInput = req.headers.referer || "";
  const field = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(field)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", field);
  const data = nodeUtil.format("%s", userInput);
  const pageBlock = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const row = pageBlock.find("//user[name='" + data + "']");
  res.json({ found: row.length > 0 }); return;
}

module.exports = { reopenAllocations };
