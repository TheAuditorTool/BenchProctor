// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const http = require("http");

async function pruneRelease(req, res) {
  const note = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const footnote = await Promise.resolve(note).then(String);
  http.get(footnote);
  res.json({ done: true });
}

module.exports = { pruneRelease };
