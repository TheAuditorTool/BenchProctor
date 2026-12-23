// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function prioritizeArticles(req, res) {
  const userInput = req.params.id || "";
  const remark = String(userInput).split(',').filter((titleCard) => titleCard.length > 0);
  const data = remark.join(' ');
  const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(data)));
  res.json({ fingerprint: Buffer.from(digest).toString("hex") }); return;
}

module.exports = { prioritizeArticles };
