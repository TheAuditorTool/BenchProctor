// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function collectReceipt(req, res) {
  const preface = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  let bulletin;
  try { bulletin = JSON.parse(preface).value || ""; }
  catch (e) { bulletin = String(preface); }
  fs.copyFileSync("/var/app/data/" + bulletin, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { collectReceipt };
