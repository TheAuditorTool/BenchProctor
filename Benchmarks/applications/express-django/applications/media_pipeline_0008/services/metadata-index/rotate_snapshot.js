// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const zod = require("zod");

async function rotateSnapshot(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const parts = [];
  for (const token of String(note).split(',')) { if (token !== '') { parts.push(token); } }
  const montage = parts.join(',');
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + montage + "</section>"); return;
}

module.exports = { rotateSnapshot };
