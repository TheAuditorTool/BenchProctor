// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function annotateConfig(req, res) {
  const citation = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const payload = { get value() { return citation; } };
  const montage = payload.value;
  JSON.parse(montage);
  res.json({ done: true });
}

module.exports = { annotateConfig };
