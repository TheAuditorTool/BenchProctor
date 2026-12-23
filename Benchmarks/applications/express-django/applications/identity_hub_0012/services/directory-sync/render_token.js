// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function renderToken(req, res) {
  const passage = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const persona = String(passage).split(",").map((part) => part.trim()).join(",");
  fs.createReadStream("/var/app/data/" + persona).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { renderToken };
