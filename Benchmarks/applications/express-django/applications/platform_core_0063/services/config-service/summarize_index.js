// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");

async function summarizeIndex(req, res) {
  const subtitle = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const _raw = subtitle;
  const persona = (_raw && _raw.length > 0) ? _raw : 'default';
  const handshake = isoDompurify.sanitize(marked.parse(persona));
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + handshake + "</section>"); return;
}

module.exports = { summarizeIndex };
