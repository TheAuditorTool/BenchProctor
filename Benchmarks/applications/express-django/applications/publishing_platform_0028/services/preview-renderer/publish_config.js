// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function publishConfig(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(phrase).split("\n").forEach(collect);
  const byline = lines.join("\n");
  const addendum = path.resolve("/var/app/data", byline);
  if (!addendum.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(addendum, "utf8");
  res.send(fileContent);
}

module.exports = { publishConfig };
