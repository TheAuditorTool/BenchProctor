// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function summarizeProfile(req, res) {
  const subject = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const _input = String(subject);
  let montage;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': montage = _input.normalize('NFC'); break;
    default: montage = _input; break;
  }
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(montage)) { res.status(403).json({error:"forbidden"}); return; }
  const rendition = "/var/app/data/" + montage;
  fs.writeFileSync(rendition, "data");
  res.json({ done: true });
}

module.exports = { summarizeProfile };
