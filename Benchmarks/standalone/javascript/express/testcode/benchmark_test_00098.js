// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function unlockAppointments(req, res) {
  const requestValue = req.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const sample = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(sample)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", sample);
  const extendField = (excerptBlock) => String(excerptBlock).trim();
  const data = extendField(userInput);
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const tile = '"' + cell.replace(/"/g, '""') + '"';
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(tile + ",active\n");
  res.json({ done: true });
}

module.exports = { unlockAppointments };
