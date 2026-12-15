// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const holdWarranties = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const cell = /^[=+\-@\t\r]/.test(String(userInput)) ? "'" + String(userInput) : String(userInput);
  const quoted = '"' + cell.replace(/"/g, '""') + '"';
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(quoted + ",active\n");
  ctx.body = { ack: true };
}

module.exports = { holdWarranties };
