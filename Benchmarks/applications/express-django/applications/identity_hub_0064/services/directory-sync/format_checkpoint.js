// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const path = require("path");
const nodeUtil = require("util");

async function formatCheckpoint(req, res) {
  const passage = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const persona = nodeUtil.format("%s", passage);
  const excerpt = "/var/app/data/" + path.basename(persona);
  fs.copyFileSync(excerpt, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { formatCheckpoint };
