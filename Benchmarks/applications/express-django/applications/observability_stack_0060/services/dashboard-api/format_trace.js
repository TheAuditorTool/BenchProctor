// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function formatTrace(req, res) {
  const memo = req.params.id || "";
  const _raw = memo;
  const cohort = (_raw && _raw.length > 0) ? _raw : 'default';
  await db.query("SELECT * FROM users WHERE id = $1", [cohort]);
  res.json({ done: true });
}

module.exports = { formatTrace };
