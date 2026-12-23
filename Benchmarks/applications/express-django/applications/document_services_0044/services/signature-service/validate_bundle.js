// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const { sanitizeHtml } = require("./shared");

async function validateBundle(req, res) {
  const requestValue = req.body?.item?.value || "";
  const phrase = joi.string().validate(requestValue).value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(sanitizeHtml(captionParam)); return; }
  const _raw = phrase;
  const dossier = (_raw && _raw.length > 0) ? _raw : 'default';
  const addendum = sanitizeHtml(dossier);
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: addendum });
  res.send(page);
}

module.exports = { validateBundle };
