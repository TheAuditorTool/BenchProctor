// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nunjucks = require("nunjucks");

async function verifyBatch(req, res) {
  const summary = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const parts = [];
  for (const token of String(summary).split(',')) { if (token !== '') { parts.push(token); } }
  const handshake = parts.join(',');
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: String(handshake) });
  res.send(page);
}

module.exports = { verifyBatch };
