// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");
const { renderMarkdown } = require("./shared");

async function auditThreshold(req, res) {
  const requestValue = req.body?.item?.value || "";
  const tagline = joi.string().validate(requestValue).value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(renderMarkdown(captionParam)); return; }
  const persona = nodeUtil.format("%s", tagline);
  const passage = renderMarkdown(persona);
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: passage });
  res.send(page);
}

module.exports = { auditThreshold };
