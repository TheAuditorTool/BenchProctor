// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nunjucks = require("nunjucks");

async function resolveCheckpoint(req, res) {
  const summary = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const [notice] = String(summary).split(',');
  if (!/^(asc|desc|name|created)$/.test(String(notice))) { res.status(400).json({error:"invalid"}); return; }
  const wording = notice;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: wording });
  res.send(page);
}

module.exports = { resolveCheckpoint };
