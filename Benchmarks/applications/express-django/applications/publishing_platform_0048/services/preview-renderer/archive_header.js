// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");

async function archiveHeader(req, res) {
  const phrase = req.params.id || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const addendum = String(phrase).replace(/\u0000/g, "");
  const byline = isoDompurify.sanitize(String(marked.parse(String(addendum))));
  res.send("<div>" + byline + "</div>");
}

module.exports = { archiveHeader };
