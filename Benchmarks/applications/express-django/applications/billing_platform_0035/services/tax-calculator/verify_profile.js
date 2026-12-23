// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function verifyProfile(req, res) {
  const subject = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(subject).split("\n").forEach(collect);
  const arrears = lines.join("\n");
  const dunning = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(arrears));
  await fetch(String(dunning), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { verifyProfile };
