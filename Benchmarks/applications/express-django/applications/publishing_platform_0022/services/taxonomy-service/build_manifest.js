// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function buildManifest(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const notice = _requestDoc.value;
  const trim = (v) => String(v).trim();
  const addendum = trim(notice);
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(addendum)) { res.status(400).json({error:"invalid"}); return; }
  const byline = addendum;
  fs.createReadStream("/var/app/data/" + byline).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { buildManifest };
