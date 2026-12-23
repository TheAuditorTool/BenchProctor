// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function restoreDonations(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  function arrangeLine(sheet) { return String(sheet).normalize("NFC"); }
  const data = arrangeLine(userInput);
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}

module.exports = { restoreDonations };
