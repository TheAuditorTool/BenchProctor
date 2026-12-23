// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function archiveRecord(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const note = _requestDoc.value;
  const tokens = String(note).split(',').filter((t) => t.length > 0);
  const summary = tokens.join(' ');
  const heading = "/var/app/data/" + path.basename(summary);
  const fileContent = fs.readFileSync(heading, "utf8");
  res.send(fileContent);
}

module.exports = { archiveRecord };
