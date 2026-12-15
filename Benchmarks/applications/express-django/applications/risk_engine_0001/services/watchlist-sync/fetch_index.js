// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nunjucks = require("nunjucks");

async function fetchIndex(req, res) {
  const heading = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const grievance = String(heading).replace(/\u0000/g, "");
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: grievance });
  res.send(page);
}

module.exports = { fetchIndex };
