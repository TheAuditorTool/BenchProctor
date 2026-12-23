// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function loadConfig(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const bulletin = Buffer.from(phrase, "hex").toString();
  if (!/^(asc|desc|name|created)$/.test(String(bulletin))) { res.status(400).json({error:"invalid"}); return; }
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: bulletin });
  res.send(page);
}

module.exports = { loadConfig };
