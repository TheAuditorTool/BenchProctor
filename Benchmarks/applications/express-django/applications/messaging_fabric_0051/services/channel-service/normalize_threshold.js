// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function normalizeThreshold(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const caption = _requestDoc.value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const bulletin = normalize(caption);
  const summary = "/var/app/data/" + path.basename(bulletin);
  const fileContent = fs.readFileSync(summary, "utf8");
  res.send(fileContent);
}

module.exports = { normalizeThreshold };
