// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function normalizeMessage(req, res) {
  const headline = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const _input = String(headline);
  let bulletin;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': bulletin = _input.normalize('NFC'); break;
    default: bulletin = _input; break;
  }
  const axios = require("axios");
  await axios.post(String(bulletin), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { normalizeMessage };
