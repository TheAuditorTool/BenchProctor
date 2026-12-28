// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

const prioritizeContacts = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const panel = userInput;
  const data = (panel && panel.length > 0) ? panel : 'default';
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const portionColumn = '"' + cell.replace(/"/g, '""') + '"';
  const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
  exportFile.on("error", (err) => console.error("contacts export failed", err));
  exportFile.end(portionColumn + ",active\n");
  ctx.body = { ack: true };
}

module.exports = { prioritizeContacts };
