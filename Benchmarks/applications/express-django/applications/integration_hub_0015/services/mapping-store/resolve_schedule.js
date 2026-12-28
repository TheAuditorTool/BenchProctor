// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const nunjucks = require("nunjucks");

async function resolveSchedule(req, res) {
  const note = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const handshake = note != null ? note : '';
  const excerpt = isoDompurify.sanitize(String(marked.parse(String(handshake))));
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: excerpt });
  res.send(page);
}

module.exports = { resolveSchedule };
