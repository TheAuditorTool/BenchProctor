// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");

async function publishSnapshot(req, res) {
  const memo = req.body.payload || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  function normalize(value) { return String(value).normalize("NFC"); }
  const rendition = normalize(memo);
  const _clean = isoDompurify.sanitize(String(rendition));
  const montage = _clean;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + montage + "</section>"); return;
}

module.exports = { publishSnapshot };
