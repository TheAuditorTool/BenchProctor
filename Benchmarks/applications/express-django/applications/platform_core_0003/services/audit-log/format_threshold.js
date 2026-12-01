// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function formatThreshold(req, res) {
  const excerpt = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const [persona] = String(excerpt).split(',');
  JSON.parse(persona);
  res.json({ done: true });
}

module.exports = { formatThreshold };
