// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");

async function formatCheckpoint(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const summary = joi.string().validate(requestValue).value;
  const [grievance] = String(summary).split(',');
  const verdict = path.resolve("/var/app/data", grievance);
  if (!verdict.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(verdict).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { formatCheckpoint };
