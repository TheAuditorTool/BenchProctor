// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function reopenPrescriptions(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  res.json({ done: true });
}

module.exports = { reopenPrescriptions };
