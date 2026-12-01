// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function summarizeManifest(req, res) {
  const citation = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const montage = String(citation).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(montage))) { res.status(400).json({error:"invalid"}); return; }
  const rendition = montage;
  fs.unlinkSync("/var/app/data/" + rendition);
  res.json({ done: true });
}

module.exports = { summarizeManifest };
