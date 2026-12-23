// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function suspendItineraries(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const record = String(req.query.company ?? "none");
  const fieldStrip = /^[=+\-@\t\r]/.test(String(record)) ? "'" + String(record) : String(record);
  const sample = '"' + fieldStrip.replace(/"/g, '""') + '"';
  const row = [sample, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  const cell = String(userInput);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ done: true });
}

module.exports = suspendItineraries;
