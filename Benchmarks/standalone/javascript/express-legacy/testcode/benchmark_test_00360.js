// SPDX-License-Identifier: Apache-2.0

async function finalizeTeams(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9_.#\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const { DataSource } = require("typeorm");
  const cell = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await cell.initialize();
  await cell.query("SELECT * FROM users WHERE id = '" + data + "'");
  res.json({ done: true });
}

module.exports = { finalizeTeams };
