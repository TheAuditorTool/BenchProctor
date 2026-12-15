// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const path = require("path");

async function renderHeader(req, res) {
  const excerpt = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const received = { value: String(excerpt), receivedAt: Date.now() };
  const { value: persona } = received;
  const wording = "/var/app/data/" + path.basename(persona);
  fs.createReadStream(wording).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { renderHeader };
