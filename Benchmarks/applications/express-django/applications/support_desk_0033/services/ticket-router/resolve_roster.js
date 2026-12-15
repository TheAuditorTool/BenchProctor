// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function resolveRoster(req, res) {
  const tagline = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const inquiry = String(tagline).replace(/\u0000/g, "");
  res.send("<div>" + inquiry + "</div>");
}

module.exports = { resolveRoster };
