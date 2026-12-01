// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function compactSnapshot(req, res) {
  const caption = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const montage = await Promise.resolve(caption);
  const axios = require("axios");
  const outbound = { method: "get", url: String(montage), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { compactSnapshot };
