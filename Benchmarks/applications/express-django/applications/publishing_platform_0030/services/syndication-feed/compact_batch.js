// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function compactBatch(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const transcript = _requestDoc.value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const byline = normalize(transcript);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(byline)) });
  res.send(page);
}

module.exports = { compactBatch };
