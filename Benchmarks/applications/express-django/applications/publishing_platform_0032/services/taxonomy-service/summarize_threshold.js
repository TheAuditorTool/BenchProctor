// SPDX-License-Identifier: Apache-2.0
const { db, renderMarkdown } = require("./shared");
const nunjucks = require("nunjucks");

async function summarizeThreshold(req, res) {
  const subject = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const addendum = renderMarkdown(subject);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: addendum });
  res.send(page);
}

module.exports = { summarizeThreshold };
