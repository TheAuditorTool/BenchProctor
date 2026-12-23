// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const joi = require("joi");

async function submitWarranties(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const record = String(req.query.company ?? "none");
  const stripRow = /^[=+\-@\t\r]/.test(String(record)) ? "'" + String(record) : String(record);
  const sample = '"' + stripRow.replace(/"/g, '""') + '"';
  const tile = [sample, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", tile + "\n");
  const panelLine = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: text, value: item } = panelLine.validate(userInput);
  if (text) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(item);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ done: true });
}

module.exports = { submitWarranties };
