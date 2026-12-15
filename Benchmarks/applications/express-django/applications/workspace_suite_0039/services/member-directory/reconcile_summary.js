// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function reconcileSummary(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const headline = joi.string().validate(requestValue).value;
  const [heading] = String(headline).split(',');
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(heading)) { res.status(403).json({error:"forbidden"}); return; }
  const footnote = "/var/app/data/" + heading;
  fs.createReadStream(footnote).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { reconcileSummary };
