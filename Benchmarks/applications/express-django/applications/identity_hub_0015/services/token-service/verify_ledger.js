// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function verifyLedger(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const citation = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(citation) });
  const persona = options.value;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(persona)) { res.status(403).json({error:"forbidden"}); return; }
  const preface = "/var/app/data/" + persona;
  fs.createReadStream(preface).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { verifyLedger };
