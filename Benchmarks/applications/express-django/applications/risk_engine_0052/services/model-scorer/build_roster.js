// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function buildRoster(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const memo = _requestDoc.value;
  const verdict = Buffer.from(memo, "hex").toString();
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(verdict)) { res.status(400).json({error:"invalid"}); return; }
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(verdict)) });
  res.send(page);
}

module.exports = { buildRoster };
