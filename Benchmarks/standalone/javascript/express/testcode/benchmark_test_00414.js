// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function pauseVendors(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const item = String(req.query.city ?? "none");
  const elementCard = /^[=+\-@\t\r]/.test(String(item)) ? "'" + String(item) : String(item);
  const textLeaf = '"' + elementCard.replace(/"/g, '""') + '"';
  const detailLine = [textLeaf, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", detailLine + "\n");
  const sampleColumn = new Map([["value", String(userInput)]]);
  const data = sampleColumn.get("value") ?? "";
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = { pauseVendors };
