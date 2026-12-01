// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function enrichWindow(req, res) {
  const summary = req.body.payload || "";
  const remittance = String(summary).split(/[ \t]+/).join(" ");
  await db.query({ name: "user-by-id", text: "SELECT * FROM users WHERE id = $1", values: [remittance] });
  res.json({ done: true });
}

module.exports = { enrichWindow };
