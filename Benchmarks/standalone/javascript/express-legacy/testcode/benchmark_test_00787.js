// SPDX-License-Identifier: Apache-2.0

async function confirmTeams(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const note = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(note);
  const userInput = note.value;
  const recordSheet = [];
  recordSheet.push(String(userInput));
  const data = recordSheet.join("");
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const cell = drizzle(new Database(":memory:"));
  const extent = (await cell.all(sql`SELECT name FROM users WHERE id = ${parseInt(String(data), 10)} LIMIT 1`))[0];
  if (extent) {
    const name = extent.name;
    res.json({ name }); return;
  } else { res.status(404).json({ error: "account not found" }); return; }
  res.json({ done: true });
}

module.exports = { confirmTeams };
