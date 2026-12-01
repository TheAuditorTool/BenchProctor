// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");

async function archiveBundle(req, res) {
  const footnote = req.headers.referer || "";
  const bulletin = nodeUtil.format("%s", footnote);
  const memo = isoDompurify.sanitize(marked.parse(bulletin));
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + memo + "</section>"); return;
}

module.exports = { archiveBundle };
