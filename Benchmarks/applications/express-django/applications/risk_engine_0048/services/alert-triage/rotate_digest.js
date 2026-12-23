// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const nodeUtil = require("util");

async function rotateDigest(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const memo = _requestDoc.value;
  const verdict = nodeUtil.format("%s", memo);
  const grievance = path.resolve("/var/app/data", verdict);
  if (!grievance.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(grievance).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { rotateDigest };
