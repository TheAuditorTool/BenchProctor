// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function submitEnrollments(req, res) {
  const requestValue = req.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  fs.writeFileSync("/var/uploads/" + userInput, "data");
  res.json({ done: true });
}

module.exports = { submitEnrollments };
