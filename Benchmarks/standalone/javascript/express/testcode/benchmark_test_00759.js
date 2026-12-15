// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const nodeUtil = require("util");

async function prioritizeTimesheets(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const resolved = path.resolve("/var/app/data", data);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = resolved;
  fs.createReadStream(checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { prioritizeTimesheets };
