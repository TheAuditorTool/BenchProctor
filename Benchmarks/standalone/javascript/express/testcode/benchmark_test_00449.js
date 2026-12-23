// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function mergeJobs(req, res) {
  const requestValue = req.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const row = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(row)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", row);
  const arrangePage = (segmentPiece) => String(segmentPiece).trim();
  const data = arrangePage(userInput);
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ done: true });
}

module.exports = { mergeJobs };
