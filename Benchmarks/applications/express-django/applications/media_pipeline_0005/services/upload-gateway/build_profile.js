// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function buildProfile(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const footnote = _requestDoc.value;
  let montage;
  try { montage = JSON.parse(footnote).value || footnote; }
  catch (e) { montage = footnote; }
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(montage)) { res.status(403).json({error:"forbidden"}); return; }
  const rendition = "/var/app/data/" + montage;
  fs.createReadStream(rendition).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { buildProfile };
