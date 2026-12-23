// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function transferCustomers(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (networkError) { data = userInput; }
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  const item = '"' + cell.replace(/"/g, '""') + '"';
  const row = [item, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/customers/transfer").post(transferCustomers);
};
