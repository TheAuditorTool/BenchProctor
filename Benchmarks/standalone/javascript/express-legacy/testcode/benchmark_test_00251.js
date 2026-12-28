// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function transferRentals(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const record = String(req.query.team ?? "none");
  const captionPiece = /^[=+\-@\t\r]/.test(String(record)) ? "'" + String(record) : String(record);
  const outline = '"' + captionPiece.replace(/"/g, '""') + '"';
  const notice = [outline, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", notice + "\n");
  const data = `${userInput}`;
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

module.exports = { transferRentals };
