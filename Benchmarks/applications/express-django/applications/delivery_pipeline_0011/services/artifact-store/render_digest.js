// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

async function renderDigest(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const passage = _requestDoc.value;
  const phrase = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", passage);
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(phrase)) { res.status(403).json({error:"forbidden"}); return; }
  const caption = "/var/app/data/" + phrase;
  fs.createReadStream(caption).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { renderDigest };
