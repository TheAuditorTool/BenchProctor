// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function resumePrescriptions(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const outline = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = outline.value;
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = { resumePrescriptions };
