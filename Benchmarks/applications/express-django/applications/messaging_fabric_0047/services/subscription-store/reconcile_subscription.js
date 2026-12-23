// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function reconcileSubscription(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const tagline = _requestDoc.value;
  const parts = [];
  for (const token of String(tagline).split(',')) { if (token !== '') { parts.push(token); } }
  const bulletin = parts.join(',');
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(bulletin)) });
  res.send(page);
}

module.exports = { reconcileSubscription };
