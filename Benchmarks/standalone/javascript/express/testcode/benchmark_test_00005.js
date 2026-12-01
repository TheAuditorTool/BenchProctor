// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function BenchmarkTest00005(req, res) {
  const userInput = req.headers.authorization || "";
  await db.query({ name: "user-by-id", text: "SELECT * FROM users WHERE id = $1", values: [userInput] });
  res.json({ done: true });
}

module.exports = { BenchmarkTest00005 };
