// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function mergeManifest(req, res) {
  const headline = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const payload = { raw: headline, get value() { return String(this.raw).normalize("NFC"); } };
  const cohort = payload.value;
  await fetch(String(cohort), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { mergeManifest };
