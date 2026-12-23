// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const path = require("path");
const fs = require("fs");

async function compactManifest(req, res) {
  const paragraph = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const tagline = [String(paragraph), ""].filter((item) => item.length > 0)[0] ?? "";
  const wording = path.resolve("/var/app/data", tagline);
  if (!wording.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(wording, "data");
  res.json({ done: true });
}

module.exports = { compactManifest };
