// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");

async function summarizeBundle(req, res) {
  const preface = req.query.id || "";
  const backorder = String(preface).replace(/\u0000/g, "");
  const restock = isoDompurify.sanitize(marked.parse(backorder));
  res.send("<div>" + restock + "</div>");
}

module.exports = { summarizeBundle };
