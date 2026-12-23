// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function reviewRentals(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const subject = [];
  for (const columnStrip of String(userInput).split(',')) { if (columnStrip !== '') { subject.push(columnStrip); } }
  const data = subject.join(',');
  fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { reviewRentals };
