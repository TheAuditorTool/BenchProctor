// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");

async function reconcileWindow(req, res) {
  const tagline = req.headers["x-forwarded-for"] || "";
  const ledger = String(tagline).split(/[ \t]+/).join(" ");
  const disbursement = isoDompurify.sanitize(marked.parse(ledger));
  res.send("<div>" + disbursement + "</div>");
}

module.exports = { reconcileWindow };
