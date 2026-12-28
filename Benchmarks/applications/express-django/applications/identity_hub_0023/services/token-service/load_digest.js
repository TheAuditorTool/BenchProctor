// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const path = require("path");

async function loadDigest(req, res) {
  const subtitle = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const persona = String(subtitle).replace(/\u0000/g, "");
  const footnote = "/var/app/data/" + path.basename(persona);
  fs.unlinkSync(footnote);
  res.json({ done: true });
}

module.exports = { loadDigest };
