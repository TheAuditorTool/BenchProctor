// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const path = require("path");
const fs = require("fs");

async function formatHeader(req, res) {
  const synopsis = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const payload = { raw: synopsis, get value() { return String(this.raw).normalize("NFC"); } };
  const handshake = payload.value;
  const note = path.resolve("/var/app/data", handshake);
  if (!note.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(note).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { formatHeader };
