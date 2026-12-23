// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");

async function formatHeader(req, res) {
  const headline = req.headers["x-forwarded-for"] || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const notice = isoDompurify.sanitize(String(marked.parse(String(headline))));
  res.send("<div>" + notice + "</div>");
}

module.exports = { formatHeader };
