// SPDX-License-Identifier: Apache-2.0

async function showPrescriptions(req, res) {
  const userInput = req.headers.authorization || "";
  const remark = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(remark)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", remark);
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const { DataSource } = require("typeorm");
  const slotColumn = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await slotColumn.initialize();
  await slotColumn.query(...slotColumn.driver.escapeQueryWithParameters("SELECT * FROM users WHERE id = :id", { id: data }));
  res.json({ done: true });
}

module.exports = { showPrescriptions };
