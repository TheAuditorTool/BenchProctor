// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function buildDigest(req, res) {
  const note = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: note });
  res.send(page);
}

module.exports = { buildDigest };
