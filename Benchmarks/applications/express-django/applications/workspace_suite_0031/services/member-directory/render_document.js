// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const joi = require("joi");

async function renderDocument(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const caption = joi.string().validate(requestValue).value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const parts = [];
  for (const token of String(caption).split(',')) { if (token !== '') { parts.push(token); } }
  const synopsis = parts.join(',');
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + synopsis + "</section>"); return;
}

module.exports = { renderDocument };
