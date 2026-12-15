// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nunjucks = require("nunjucks");

async function collectMapping(req, res) {
  const phrase = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const _raw = phrase;
  const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: String(handshake) });
  res.send(page);
}

module.exports = { collectMapping };
