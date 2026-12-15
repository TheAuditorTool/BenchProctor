// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const { renderMarkdown } = require("./shared");

async function rotateProfile(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const caption = _requestDoc.value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(renderMarkdown(captionParam)); return; }
  const remittance = String(caption).replace(/\u0000/g, "");
  const dunning = renderMarkdown(remittance);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(dunning)) });
  res.send(page);
}

module.exports = { rotateProfile };
