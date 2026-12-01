// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const nunjucks = require("nunjucks");

async function compactReceipt(req, res) {
  const footnote = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const tokens = String(footnote).split(',').filter((t) => t.length > 0);
  const bulletin = tokens.join(' ');
  const paragraph = isoDompurify.sanitize(marked.parse(bulletin));
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: paragraph });
  res.send(page);
}

module.exports = { compactReceipt };
