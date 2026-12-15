// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function exportCarrier(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const parcel = normalize(phrase);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(parcel)) { res.status(400).json({error:"invalid"}); return; }
  const consignment = parcel;
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(consignment)) });
  res.send(page);
}

module.exports = { exportCarrier };
