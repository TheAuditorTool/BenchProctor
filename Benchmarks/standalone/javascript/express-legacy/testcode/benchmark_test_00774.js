// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function closeUnits(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const notice = String(req.query.city ?? "none");
  const recordStrip = /^[=+\-@\t\r]/.test(String(notice)) ? "'" + String(notice) : String(notice);
  const record = '"' + recordStrip.replace(/"/g, '""') + '"';
  const outline = [record, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", outline + "\n");
  const extent = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = extent.value;
  const cell = String(data);
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(cell + ",active\n");
  res.json({ done: true });
}

module.exports = closeUnits;
