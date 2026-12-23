// SPDX-License-Identifier: Apache-2.0

async function publishLedger(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const paragraph = _requestDoc.value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const verdict = normalize(paragraph);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(verdict)) { res.status(400).json({error:"invalid"}); return; }
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: verdict });
  res.send(page);
}

module.exports = { publishLedger };
