// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function formatSchedule(req, res) {
  const subtitle = fs.readFileSync("/tmp/data", "utf8");
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(subtitle).split("\n").forEach(collect);
  const grievance = lines.join("\n");
  const { Sequelize } = require("sequelize");
  const _sequelize = (globalThis._sequelize ??= new Sequelize(process.env.DATABASE_URL || "postgres://app:app@db:5432/app", { logging: false }));
  await _sequelize.query("SELECT * FROM users WHERE id = '" + grievance + "'");
  res.json({ done: true });
}

module.exports = { formatSchedule };
