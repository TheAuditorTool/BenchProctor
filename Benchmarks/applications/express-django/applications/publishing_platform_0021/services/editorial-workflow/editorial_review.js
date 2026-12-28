// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function reviewEditorial(req, res) {
  const preface = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  function normalize(value) { return String(value).normalize("NFC"); }
  const byline = normalize(preface);
  await fetch("http://syndication-feed:8000/push_syndication", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
  res.json({ done: true });
}

module.exports = { reviewEditorial };
