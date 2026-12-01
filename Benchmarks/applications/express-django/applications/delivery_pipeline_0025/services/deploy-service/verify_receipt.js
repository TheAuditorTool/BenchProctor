// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nunjucks = require("nunjucks");

async function verifyReceipt(req, res) {
  const note = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const footnote = Buffer.from(note, "base64").toString();
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: footnote });
  res.send(page);
}

module.exports = { verifyReceipt };
