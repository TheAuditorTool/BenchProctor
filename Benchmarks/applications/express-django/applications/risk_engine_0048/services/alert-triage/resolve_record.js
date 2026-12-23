// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");

async function resolveRecord(req, res) {
  const memo = req.body || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const verdict = new TextDecoder("utf-8").decode(Buffer.from(memo, "utf-8"));
  const grievance = isoDompurify.sanitize(String(verdict));
  res.send("<div>" + grievance + "</div>");
}

module.exports = { resolveRecord };
