// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const http = require("http");

async function auditDigest(req, res) {
  const transcript = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const _input = String(transcript);
  let voucher;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': voucher = _input.normalize('NFC'); break;
    default: voucher = _input; break;
  }
  http.get(voucher);
  res.json({ done: true });
}

module.exports = { auditDigest };
