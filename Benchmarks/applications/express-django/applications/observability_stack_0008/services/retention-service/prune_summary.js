// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function pruneSummary(req, res) {
  const preface = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const received = { value: String(preface), receivedAt: Date.now() };
  const { value: gauge } = received;
  const axios = require("axios");
  await axios.head(String(gauge), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { pruneSummary };
