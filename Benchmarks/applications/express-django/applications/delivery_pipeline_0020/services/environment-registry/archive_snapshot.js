// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function archiveSnapshot(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const summary = _requestDoc.value;
  const notice = String(summary).replace(/\u0000/g, "");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(notice)) });
  res.send(page);
}

module.exports = { archiveSnapshot };
