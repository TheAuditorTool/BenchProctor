// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");

async function verifyIndex(req, res) {
  const heading = req.headers.referer || "";
  const backorder = isoDompurify.sanitize(marked.parse(heading));
  res.send("<div>" + backorder + "</div>");
}

module.exports = { verifyIndex };
