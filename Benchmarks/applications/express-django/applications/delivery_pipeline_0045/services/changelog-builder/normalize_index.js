// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function normalizeIndex(req, res) {
  const paragraph = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const [tagline] = String(paragraph).split(',');
  res.send(String(tagline).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;"));
}

module.exports = { normalizeIndex };
