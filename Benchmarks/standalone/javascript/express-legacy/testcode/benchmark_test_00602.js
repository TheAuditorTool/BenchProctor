// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function restoreContracts(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const part = String(req.query.team ?? "none");
  const excerptLine = /^[=+\-@\t\r]/.test(String(part)) ? "'" + String(part) : String(part);
  const notice = '"' + excerptLine.replace(/"/g, '""') + '"';
  const record = [notice, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", record + "\n");
  const data = `${userInput}`;
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

module.exports = (app) => {
  app.route("/contracts/restore").post((req, res, next) => restoreContracts(req, res).catch(next));
};
