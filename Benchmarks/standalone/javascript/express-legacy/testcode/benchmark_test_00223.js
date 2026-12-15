// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function estimatePickups(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = { estimatePickups };
