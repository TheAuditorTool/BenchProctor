// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function loadBundle(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const blurb = _requestDoc.value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const wording = normalize(blurb);
  const note = wording.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(note)) });
  res.send(page);
}

module.exports = { loadBundle };
