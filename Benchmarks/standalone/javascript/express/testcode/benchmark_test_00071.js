// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00071(req, res) {
  const userInput = req.body?.payload || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const { Sequelize } = require("sequelize");
  const _sequelize = new Sequelize("sqlite::memory:", { logging: false });
  await _sequelize.query("SELECT * FROM users WHERE id = '" + data + "'");
  res.json({ done: true });
}

module.exports = { BenchmarkTest00071 };
