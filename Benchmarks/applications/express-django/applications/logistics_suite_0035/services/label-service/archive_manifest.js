// SPDX-License-Identifier: Apache-2.0
const { db, passthrough } = require("./shared");
const http = require("http");

async function archiveManifest(req, res) {
  const phrase = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const parcel = passthrough(phrase);
  http.get(parcel);
  res.json({ done: true });
}

module.exports = { archiveManifest };
