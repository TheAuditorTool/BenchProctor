// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function renderIndex(req, res) {
  const requestValue = req.cookies.session_token || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const caption = _requestDoc.value;
  const [synopsis] = String(caption).split(',');
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(synopsis)) { res.status(403).json({error:"forbidden"}); return; }
  const snippet = "/var/app/data/" + synopsis;
  const fileContent = fs.readFileSync(snippet, "utf8");
  res.send(fileContent);
}

module.exports = { renderIndex };
