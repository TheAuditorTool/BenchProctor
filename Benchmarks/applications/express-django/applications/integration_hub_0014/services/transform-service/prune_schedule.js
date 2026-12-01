// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nunjucks = require("nunjucks");

async function pruneSchedule(req, res) {
  const excerpt = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const handshake = String(excerpt).split(/[ \t]+/).join(" ");
  if (!/^(asc|desc|name|created)$/.test(String(handshake))) { res.status(400).json({error:"invalid"}); return; }
  const wording = handshake;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: wording });
  res.send(page);
}

module.exports = { pruneSchedule };
