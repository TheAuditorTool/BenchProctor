// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const nodeUtil = require("util");

async function archiveSummary(req, res) {
  const snippet = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const restock = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", snippet);
  fs.createReadStream("/var/app/data/" + restock).on("error", () => res.status(404).end()).pipe(res); return;
}

module.exports = { archiveSummary };
