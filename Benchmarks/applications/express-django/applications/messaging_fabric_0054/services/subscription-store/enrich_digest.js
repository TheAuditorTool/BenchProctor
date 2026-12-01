// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function enrichDigest(req, res) {
  const subtitle = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  JSON.parse(subtitle);
  res.json({ done: true });
}

module.exports = { enrichDigest };
