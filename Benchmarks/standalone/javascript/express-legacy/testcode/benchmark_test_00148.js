// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function reassignAssets(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  fs.writeFileSync("/var/uploads/" + data, "data");
  res.json({ done: true });
}

module.exports = { reassignAssets };
