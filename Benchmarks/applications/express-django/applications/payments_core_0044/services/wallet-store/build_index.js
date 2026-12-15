// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");

async function buildIndex(req, res) {
  const heading = req.headers["x-forwarded-for"] || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(captionParam))); return; }
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(heading).split("\n").forEach(collect);
  const ledger = lines.join("\n");
  const _clean = isoDompurify.sanitize(String(ledger));
  const disbursement = _clean;
  res.send("<div>" + disbursement + "</div>");
}

module.exports = { buildIndex };
