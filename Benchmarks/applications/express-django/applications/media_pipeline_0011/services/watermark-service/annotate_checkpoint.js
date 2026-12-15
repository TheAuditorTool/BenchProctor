// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function annotateCheckpoint(req, res) {
  const memo = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const [rendition] = String(memo).split(',');
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const montage = destinations.get(String(rendition));
  if (montage === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(montage), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { annotateCheckpoint };
