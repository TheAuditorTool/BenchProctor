// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function assignFacilities(req, res) {
  const userInput = req.query.id || "";
  const memo = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = memo.value;
  const checkedPath = path.normalize(data);
  const fileContent = fs.readFileSync("/var/app/data/" + checkedPath, "utf8");
  res.send(fileContent);
}

module.exports = { assignFacilities };
