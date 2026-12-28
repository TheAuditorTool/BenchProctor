// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const { sanitizeHtml } = require("./shared");

async function compactWindow(req, res) {
  const requestValue = req.body.field || "";
  const summary = joi.string().validate(requestValue).value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(sanitizeHtml(captionParam)); return; }
  const parts = [];
  for (const token of String(summary).split(',')) { if (token !== '') { parts.push(token); } }
  const grievance = parts.join(',');
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + grievance + "</section>"); return;
}

module.exports = { compactWindow };
