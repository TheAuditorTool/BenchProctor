// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function annotateSchedule(req, res) {
  const memo = req.body.field || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const addendum = normalize(memo);
  await db.query("SELECT * FROM users WHERE id = $1", [addendum]);
  res.json({ done: true });
}

module.exports = { annotateSchedule };
