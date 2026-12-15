// SPDX-License-Identifier: Apache-2.0
const { sanitizeHtml } = require("./shared");

async function pinRewards(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(sanitizeHtml(caption)); return; }
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const _clean = sanitizeHtml(data);
  const processed = _clean;
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  res.send(page);
}

module.exports = { pinRewards };
