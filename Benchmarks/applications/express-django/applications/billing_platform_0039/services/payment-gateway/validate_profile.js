// SPDX-License-Identifier: Apache-2.0
const { db, sanitizeHtml } = require("./shared");
const nunjucks = require("nunjucks");

async function validateProfile(req, res) {
  const paragraph = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const arrears = String(paragraph).split(/[ \t]+/).join(" ");
  const remittance = sanitizeHtml(arrears);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: remittance });
  res.send(page);
}

module.exports = { validateProfile };
