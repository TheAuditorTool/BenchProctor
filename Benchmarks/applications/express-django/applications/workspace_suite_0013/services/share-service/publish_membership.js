// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");

async function publishMembership(req, res) {
  const notice = req.headers["x-custom-header"] || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const memo = Buffer.from(notice, "hex").toString();
  res.send("<div>" + memo + "</div>");
}

module.exports = { publishMembership };
