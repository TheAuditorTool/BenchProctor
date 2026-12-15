// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const http = require("http");

async function summarizeReceipt(req, res) {
  const citation = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const _raw = citation;
  const persona = (_raw && _raw.length > 0) ? _raw : 'default';
  http.get(persona);
  res.json({ done: true });
}

module.exports = { summarizeReceipt };
