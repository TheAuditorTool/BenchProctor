// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");

async function renderProfile(req, res) {
  const synopsis = req.cookies.session_token || "";
  const [transcript] = String(synopsis).split(',');
  const _clean = isoDompurify.sanitize(transcript);
  const footnote = _clean;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + footnote + "</section>"); return;
}

module.exports = { renderProfile };
