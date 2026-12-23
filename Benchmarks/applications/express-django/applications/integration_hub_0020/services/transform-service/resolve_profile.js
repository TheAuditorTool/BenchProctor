// SPDX-License-Identifier: Apache-2.0
const { db, renderMarkdown } = require("./shared");
const nunjucks = require("nunjucks");

async function resolveProfile(req, res) {
  const note = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const handshake = note != null ? note : '';
  const subtitle = renderMarkdown(handshake);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(subtitle)) });
  res.send(page);
}

module.exports = { resolveProfile };
