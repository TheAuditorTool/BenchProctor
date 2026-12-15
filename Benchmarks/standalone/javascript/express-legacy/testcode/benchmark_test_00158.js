// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");

async function reviewPositions(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(isoDompurify.sanitize(String(caption))); return; }
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  res.send("<div>" + data + "</div>");
}

module.exports = { reviewPositions };
