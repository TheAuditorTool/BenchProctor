// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function buildManifest(req, res) {
  const passage = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const remittance = Buffer.from(passage, "base64").toString();
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: remittance });
  res.send(page);
}

module.exports = { buildManifest };
