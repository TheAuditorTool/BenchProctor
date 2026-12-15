// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function validateThreshold(req, res) {
  const tagline = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const gauge = Buffer.from(tagline, "hex").toString();
  if (!/^(asc|desc|name|created)$/.test(String(gauge))) { res.status(400).json({error:"invalid"}); return; }
  const cohort = gauge;
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: cohort });
  res.send(page);
}

module.exports = { validateThreshold };
