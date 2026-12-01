// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");

async function fetchThreshold(req, res) {
  const citation = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  function normalize(value) { return String(value).normalize("NFC"); }
  const montage = normalize(citation);
  const rendition = isoDompurify.sanitize(marked.parse(montage));
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + rendition + "</section>"); return;
}

module.exports = { fetchThreshold };
