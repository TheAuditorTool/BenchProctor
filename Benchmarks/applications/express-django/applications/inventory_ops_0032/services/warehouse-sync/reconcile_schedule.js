// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function reconcileSchedule(req, res) {
  const preface = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const trim = (v) => String(v).trim();
  const backorder = trim(preface);
  JSON.parse(backorder);
  res.json({ done: true });
}

module.exports = { reconcileSchedule };
