// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function restoreRegistrations(req, res) {
  const userInput = req.headers.authorization || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}

module.exports = { restoreRegistrations };
