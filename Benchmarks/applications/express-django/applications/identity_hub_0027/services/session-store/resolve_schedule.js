// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const isoDompurify = require("isomorphic-dompurify");

async function resolveSchedule(req, res) {
  const subtitle = req.headers.referer || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const persona = nodeUtil.format("%s", subtitle);
  const _clean = isoDompurify.sanitize(String(persona));
  const excerpt = _clean;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + excerpt + "</section>"); return;
}

module.exports = { resolveSchedule };
