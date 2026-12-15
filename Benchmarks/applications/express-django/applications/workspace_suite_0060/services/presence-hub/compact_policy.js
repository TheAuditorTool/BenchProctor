// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");

async function compactPolicy(req, res) {
  const remark = req.body || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const headline = Buffer.from(remark, "base64").toString();
  const caption = isoDompurify.sanitize(String(marked.parse(String(headline))));
  res.send("<div>" + caption + "</div>");
}

module.exports = { compactPolicy };
