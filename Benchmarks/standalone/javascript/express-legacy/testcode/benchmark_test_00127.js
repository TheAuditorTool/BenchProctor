// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function priceForecasts(req, res) {
  const requestValue = req.body.multipart_field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  fs.copyFileSync("/var/app/data/" + userInput, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = priceForecasts;
